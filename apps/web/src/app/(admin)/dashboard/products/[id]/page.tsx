import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ApiError } from '@nuruzzaman/contracts';

import { Breadcrumbs } from '@/components/ui/breadcrumbs';
import { ProductEditor, type EditableProduct } from '@/features/dashboard/product-editor';
import {
  ProductCommerceManager,
  type ProductDownloadAsset,
} from '@/features/dashboard/product-commerce-manager';
import { ProductPrices } from '@/features/dashboard/product-prices';
import { sessionApi } from '@/lib/api/server';
import { adminDictionary } from '@/lib/i18n/admin-page';
import { privateMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await adminDictionary();

  return privateMetadata(t.admin.products.editTitle);
}

export default async function ProductEditPage(props: { params: Promise<{ id: string }> }) {
  const { t } = await adminDictionary();
  const { id } = await props.params;

  let product: EditableProduct;
  let releases: ProductDownloadAsset[] = [];

  try {
    const [productResponse, releaseResponse] = await Promise.all([
      sessionApi<{ data: EditableProduct }>(`/admin/products/${encodeURIComponent(id)}`),
      sessionApi<{ data: ProductDownloadAsset[] }>('/admin/download-assets'),
    ]);
    product = productResponse.data;
    const variantIds = new Set((product.all_variants ?? []).map((variant) => variant.id));
    releases = releaseResponse.data.filter((release) =>
      (release.variant_ids ?? []).some((variantId) => variantIds.has(variantId)),
    );
  } catch (error) {
    if (error instanceof ApiError && (error.status === 404 || error.isForbidden)) {
      notFound();
    }

    throw error;
  }

  return (
    <div>
      <Breadcrumbs
        trail={[
          { name: t.admin.nav.dashboard, path: '/dashboard' },
          { name: t.admin.nav.products, path: '/dashboard/products' },
          { name: product.name, path: `/dashboard/products/${id}` },
        ]}
      />

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-[length:var(--step-h1)] font-bold text-navy" data-authored="true">
          {product.name}
        </h1>
        <Link
          href="/dashboard/products/new"
          className="inline-flex min-h-11 items-center rounded-lg bg-blue px-5 font-semibold text-white hover:bg-navy"
        >
          {t.admin.products.newProduct}
        </Link>
      </div>

      {/* A course's price is set on the course itself. */}
      {product.type !== 'course' && product.all_variants?.length ? (
        <div className="mt-6">
          <ProductPrices productId={product.id} variants={product.all_variants} />
        </div>
      ) : null}

      {product.type !== 'course' ? (
        <div className="mt-6">
          <ProductCommerceManager
            productId={product.id}
            variants={product.all_variants ?? []}
            releases={releases}
          />
        </div>
      ) : null}

      <div className="mt-6">
        <ProductEditor initial={product} />
      </div>
    </div>
  );
}
