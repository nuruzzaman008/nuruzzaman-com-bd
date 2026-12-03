'use client';

import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/form';
import { ApiError, api } from '@/lib/api/browser';
import { fileSize } from '@/lib/format';
import { useLocale } from '@/lib/i18n/locale-provider';
import { slugify } from '@/lib/slug';
import { uploadInParts } from '@/lib/uploads/chunked-upload';

import type { PricedVariant } from './product-prices';

const MAX_INSTALLER_BYTES = 300 * 1024 * 1024;

export type ProductDownloadAsset = {
  id: number;
  slug: string;
  name: string;
  version: string | null;
  size_bytes: number | null;
  checksum_sha256: string | null;
  original_filename?: string | null;
  is_available: boolean;
  variant_ids?: number[];
};

function message(caught: unknown, bn: boolean): string {
  if (caught instanceof ApiError) {
    const fields = (caught as { fields?: Record<string, string[]> }).fields ?? {};

    return [caught.message, ...Object.values(fields).flat()].join(' ');
  }

  return bn ? 'কাজটি করা যায়নি। আবার চেষ্টা করুন।' : 'That did not work. Please try again.';
}

/**
 * Product-local commercial setup. A product owns its own variants and private
 * installer assets; no fixed Single/3-PC/5-PC catalogue is imposed here.
 */
export function ProductCommerceManager({
  productId,
  variants,
  releases,
}: {
  productId: number;
  variants: PricedVariant[];
  releases: ProductDownloadAsset[];
}) {
  const { locale } = useLocale();
  const bn = locale === 'bn';
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);

  async function run(work: () => Promise<void>, done: string) {
    setBusy(true);
    setError(null);
    setNotice(null);

    try {
      await work();
      setNotice(done);
      router.refresh();
    } catch (caught) {
      setError(message(caught, bn));
    } finally {
      setBusy(false);
      setProgress(null);
    }
  }

  async function createVariant(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const sku = String(form.get('sku') ?? '').trim();
    const name = String(form.get('name') ?? '').trim();
    const deviceLimitText = String(form.get('device_limit') ?? '').trim();
    const deviceLimit = deviceLimitText === '' ? null : Number(deviceLimitText);

    if (!sku || !name) {
      setError(bn ? 'SKU এবং নাম দিন।' : 'Enter an SKU and a name.');

      return;
    }

    if (deviceLimit !== null && (!Number.isInteger(deviceLimit) || deviceLimit < 1 || deviceLimit > 255)) {
      setError(bn ? 'PC limit ১ থেকে ২৫৫-এর মধ্যে দিন।' : 'PC limit must be between 1 and 255.');

      return;
    }

    await run(
      async () => {
        await api(`/admin/products/${productId}/variants`, {
          method: 'POST',
          body: {
            sku,
            name,
            device_limit: deviceLimit,
            is_active: true,
            position: variants.length,
          },
        });

        formElement.reset();
      },
      bn ? 'নতুন product variant সংরক্ষিত হয়েছে।' : 'New product variant saved.',
    );
  }

  function validateFile(candidate: File | null): candidate is File {
    if (!candidate) {
      setError(bn ? 'একটি installer file বেছে নিন।' : 'Choose an installer file.');

      return false;
    }

    if (candidate.size > MAX_INSTALLER_BYTES) {
      setError(bn ? 'Installer সর্বোচ্চ 300 MB হতে পারে।' : 'An installer can be up to 300 MB.');

      return false;
    }

    if (!/\.(exe|msi|zip)$/i.test(candidate.name)) {
      setError(bn ? '.exe, .msi বা .zip ফাইল দিন।' : 'Choose an .exe, .msi or .zip file.');

      return false;
    }

    return true;
  }

  async function attachAsset(assetId: number) {
    const activeVariants = variants.filter((variant) => variant.is_active);

    if (!activeVariants.length) {
      setError(bn ? 'আগে অন্তত একটি active variant তৈরি করুন।' : 'Create at least one active variant first.');

      return;
    }

    await run(
      async () => {
        for (const variant of activeVariants) {
          await api(`/admin/products/${productId}/variants/${variant.id}/downloads`, {
            method: 'PUT',
            body: { assets: [{ download_asset_id: assetId }] },
          });
        }
      },
      bn ? 'Installer এই product-এর active variant-এ যুক্ত হয়েছে।' : 'Installer attached to this product’s active variants.',
    );
  }

  async function uploadInstaller(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validateFile(file)) {
      return;
    }

    const activeVariants = variants.filter((variant) => variant.is_active);
    if (!activeVariants.length) {
      setError(bn ? 'আগে অন্তত একটি active variant তৈরি করুন।' : 'Create at least one active variant before uploading an installer.');

      return;
    }

    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const name = String(form.get('asset_name') ?? '').trim();
    const slug = slugify(String(form.get('asset_slug') ?? '').trim() || name);
    const version = String(form.get('asset_version') ?? '').trim();

    if (!name || !slug) {
      setError(bn ? 'Installer-এর নাম ও slug দিন।' : 'Enter the installer name and slug.');

      return;
    }

    const selected = file;

    await run(
      async () => {
        const created = await api<{ data: { id: number } }>('/admin/download-assets', {
          method: 'POST',
          body: { name, slug, version: version || null },
        });
        const parts = await uploadInParts(selected, (fraction) => setProgress(fraction));

        await api(`/admin/download-assets/${created.data.id}/file`, {
          method: 'POST',
          body: parts,
        });

        for (const variant of activeVariants) {
          await api(`/admin/products/${productId}/variants/${variant.id}/downloads`, {
            method: 'PUT',
            body: { assets: [{ download_asset_id: created.data.id }] },
          });
        }

        setFile(null);
        formElement.reset();
      },
      bn ? 'Installer upload হয়েছে এবং product variant-এ যুক্ত হয়েছে। Download এখনো বন্ধ আছে।' : 'Installer uploaded and attached. Download remains off until you publish it.',
    );
  }

  async function toggleAsset(asset: ProductDownloadAsset) {
    await run(
      async () => {
        await api(`/admin/download-assets/${asset.id}`, {
          method: 'PATCH',
          body: { is_available: !asset.is_available },
        });
      },
      asset.is_available
        ? bn
          ? 'এই installer-এর download বন্ধ হয়েছে।'
          : 'Download switched off.'
        : bn
          ? 'এই installer-এর download চালু হয়েছে।'
          : 'Download switched on.',
    );
  }

  return (
    <Card className="space-y-6 p-5 sm:p-6">
      <div>
        <h2 className="text-xl font-bold text-navy">{bn ? 'Product variants ও installer' : 'Product variants & installer'}</h2>
        <p className="mt-1 text-sm text-muted">
          {bn
            ? 'প্রতিটি product-এর variant, price ও private installer এখান থেকেই পরিচালনা করুন। 3-PC বা 5-PC preset বাধ্যতামূলক নয়।'
            : 'Manage each product’s variants, prices and private installer here. No fixed 3-PC or 5-PC preset is required.'}
        </p>
      </div>

      <form onSubmit={(event) => void createVariant(event)} className="grid gap-3 rounded-lg bg-surface p-4 sm:grid-cols-2">
        <h3 className="sm:col-span-2 text-base font-semibold text-navy">{bn ? 'নতুন variant যোগ করুন' : 'Add a product variant'}</h3>
        <label className="text-sm font-medium text-navy">
          SKU
          <Input name="sku" required maxLength={64} className="mt-1 font-latin" placeholder="YQARCH-2027-SINGLE" disabled={busy} />
        </label>
        <label className="text-sm font-medium text-navy">
          {bn ? 'Variant নাম' : 'Variant name'}
          <Input name="name" required maxLength={200} className="mt-1" placeholder="Single machine licence" disabled={busy} />
        </label>
        <label className="text-sm font-medium text-navy">
          {bn ? 'PC limit (ঐচ্ছিক)' : 'PC limit (optional)'}
          <Input name="device_limit" type="number" min={1} max={255} className="mt-1 font-latin" placeholder="1" disabled={busy} />
        </label>
        <div className="flex items-end sm:col-span-2">
          <Button type="submit" disabled={busy}>{bn ? 'Variant সংরক্ষণ' : 'Save variant'}</Button>
        </div>
      </form>
      <p className="-mt-3 text-xs text-muted">
        {bn
          ? 'Variant তৈরি হলে নিচের Prices card-এ একবারই sale ও regular price সেট করুন।'
          : 'After creating a variant, set its sale and regular price once in the Prices card below.'}
      </p>

      <div>
        <h3 className="text-base font-semibold text-navy">{bn ? 'এই product-এর variant' : 'Variants for this product'}</h3>
        {variants.length ? (
          <ul className="mt-3 divide-y divide-line rounded-lg border border-line px-4">
            {variants.map((variant) => (
              <li key={variant.id} className="py-3 text-sm text-navy">
                <span className="font-semibold">{variant.name}</span>{' '}
                <span className="font-latin text-xs text-muted">{variant.sku}</span>
                {variant.device_limit ? <span className="ms-2 text-muted">({variant.device_limit} PC)</span> : null}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-sm text-muted">{bn ? 'এখনো কোনো variant নেই।' : 'No variants yet.'}</p>
        )}
      </div>

      <form onSubmit={(event) => void uploadInstaller(event)} className="grid gap-3 rounded-lg bg-surface p-4 sm:grid-cols-2">
        <h3 className="sm:col-span-2 text-base font-semibold text-navy">{bn ? 'এই product-এর installer upload' : 'Upload this product’s installer'}</h3>
        <label className="text-sm font-medium text-navy">
          {bn ? 'Installer নাম' : 'Installer name'}
          <Input name="asset_name" required maxLength={200} className="mt-1" placeholder="YQArch AutoCAD 2027" disabled={busy} />
        </label>
        <label className="text-sm font-medium text-navy">
          Slug
          <Input name="asset_slug" maxLength={120} className="mt-1 font-latin" placeholder="yqarch-autocad-2027" disabled={busy} />
        </label>
        <label className="text-sm font-medium text-navy">
          {bn ? 'Version' : 'Version'}
          <Input name="asset_version" maxLength={40} className="mt-1 font-latin" placeholder="6.7.4" disabled={busy} />
        </label>
        <label className="text-sm font-medium text-navy">
          {bn ? 'Installer file' : 'Installer file'}
          <Input type="file" accept=".exe,.msi,.zip" className="mt-1" disabled={busy} onChange={(event) => setFile(event.target.files?.[0] ?? null)} />
        </label>
        <div className="sm:col-span-2 flex flex-wrap items-center gap-3">
          <Button type="submit" disabled={busy || !file}>{bn ? 'Upload ও attach' : 'Upload & attach'}</Button>
          {progress !== null ? <span role="status" className="text-sm text-muted">{Math.round(progress * 100)}%</span> : null}
        </div>
        <p className="sm:col-span-2 text-xs text-muted">{bn ? 'ফাইল private storage-এ থাকবে; upload-এর পরে Download আলাদা করে চালু করতে হবে।' : 'The file stays on private storage; publish the download separately after review.'}</p>
      </form>

      <div>
        <h3 className="text-base font-semibold text-navy">{bn ? 'Installer releases' : 'Installer releases'}</h3>
        {releases.length ? (
          <ul className="mt-3 space-y-3">
            {releases.map((asset) => (
              <li key={asset.id} data-asset={asset.id} className="rounded-lg border border-line p-4 text-sm">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-navy">{asset.name}</p>
                    <p className="font-latin text-xs text-muted">{asset.version ? `v${asset.version} · ` : ''}{asset.original_filename ?? 'No file'}{asset.size_bytes ? ` · ${fileSize(asset.size_bytes)}` : ''}</p>
                    {asset.checksum_sha256 ? <p className="mt-1 break-all font-latin text-xs text-muted">SHA-256: {asset.checksum_sha256}</p> : null}
                  </div>
                  <span className="text-xs font-semibold text-muted">{asset.is_available ? (bn ? 'Download চালু' : 'Download on') : (bn ? 'Download বন্ধ' : 'Download off')}</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button type="button" size="sm" variant="secondary" disabled={busy || !asset.size_bytes || !variants.some((variant) => variant.is_active)} onClick={() => void attachAsset(asset.id)}>{bn ? 'Active variant-এ attach' : 'Attach to active variants'}</Button>
                  <Button type="button" size="sm" variant="secondary" disabled={busy || !asset.size_bytes} onClick={() => void toggleAsset(asset)}>{asset.is_available ? (bn ? 'Download বন্ধ করুন' : 'Switch download off') : (bn ? 'Download চালু করুন' : 'Switch download on')}</Button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-sm text-muted">{bn ? 'এখনো কোনো installer release নেই।' : 'No installer releases yet.'}</p>
        )}
      </div>

      {error ? <p role="alert" className="text-sm text-danger">{error}</p> : null}
      {notice ? <p role="status" className="text-sm text-success">{notice}</p> : null}
    </Card>
  );
}
