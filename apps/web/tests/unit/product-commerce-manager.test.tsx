import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { ProductCommerceManager } from '@/features/dashboard/product-commerce-manager';

const request = vi.hoisted(() => vi.fn());
const refresh = vi.hoisted(() => vi.fn());
const uploadInParts = vi.hoisted(() => vi.fn());

vi.mock('next/navigation', () => ({ useRouter: () => ({ refresh }) }));
vi.mock('@/lib/api/browser', () => ({ api: request, ApiError: class extends Error {} }));
vi.mock('@/lib/uploads/chunked-upload', () => ({ uploadInParts }));
vi.mock('@/lib/i18n/locale-provider', () => ({ useLocale: () => ({ locale: 'en' as const }) }));

const variant = {
  id: 7,
  sku: 'YQARCH-2027-SINGLE',
  name: 'Single machine licence',
  credit_amount: null,
  device_limit: 1,
  is_active: true,
  price: null,
};

beforeEach(() => {
  request.mockReset();
  request.mockResolvedValue({ data: {} });
  request.mockImplementation((path: string, options?: { method?: string }) =>
    Promise.resolve(
      path === '/admin/products/18/variants' && options?.method === 'POST'
        ? { data: { id: 23 } }
        : path === '/admin/download-assets' && options?.method === 'POST'
          ? { data: { id: 42 } }
        : { data: {} },
    ),
  );
  refresh.mockReset();
  uploadInParts.mockReset();
  uploadInParts.mockResolvedValue({ upload_id: 'u-1', total: 1, filename: 'Setup.exe' });
});

describe('ProductCommerceManager', () => {
  it('creates a product-local variant without imposing a fixed licence preset', async () => {
    render(<ProductCommerceManager productId={18} variants={[]} releases={[]} />);

    fireEvent.change(screen.getByLabelText('SKU'), { target: { value: 'YQARCH-2027-SINGLE' } });
    fireEvent.change(screen.getByLabelText('Variant name'), {
      target: { value: 'Single machine licence' },
    });
    fireEvent.change(screen.getByLabelText('PC limit (optional)'), { target: { value: '1' } });
    fireEvent.click(screen.getByRole('button', { name: 'Save variant' }));

    await waitFor(() =>
      expect(request).toHaveBeenCalledWith('/admin/products/18/variants', {
        method: 'POST',
        body: {
          sku: 'YQARCH-2027-SINGLE',
          name: 'Single machine licence',
          device_limit: 1,
          is_active: true,
          position: 0,
        },
      }),
    );
    expect(refresh).toHaveBeenCalled();
  });

  it('uploads a private installer and attaches it to active variants without publishing it', async () => {
    render(<ProductCommerceManager productId={18} variants={[variant]} releases={[]} />);
    const file = new File(['MZ'], 'YQArch_Setup.exe');

    fireEvent.change(screen.getByLabelText('Installer file'), { target: { files: [file] } });
    fireEvent.change(screen.getByLabelText('Installer name'), {
      target: { value: 'YQArch AutoCAD 2027' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Upload & attach' }));

    await waitFor(() =>
      expect(request).toHaveBeenCalledWith('/admin/download-assets', {
        method: 'POST',
        body: {
          name: 'YQArch AutoCAD 2027',
          slug: 'yqarch-autocad-2027',
          version: null,
        },
      }),
    );
    expect(uploadInParts).toHaveBeenCalledWith(file, expect.any(Function));
    expect(request).toHaveBeenCalledWith('/admin/products/18/variants/7/downloads', {
      method: 'PUT',
      body: { assets: [{ download_asset_id: 42 }] },
    });
    await waitFor(() => expect(screen.getByText(/Download remains off/)).toBeInTheDocument());
  });

  it('does not create an orphan installer when the product has no active variant', async () => {
    render(<ProductCommerceManager productId={18} variants={[]} releases={[]} />);
    const file = new File(['MZ'], 'YQArch_Setup.exe');

    fireEvent.change(screen.getByLabelText('Installer file'), { target: { files: [file] } });
    fireEvent.change(screen.getByLabelText('Installer name'), {
      target: { value: 'YQArch AutoCAD 2027' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Upload & attach' }));

    await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent('Create at least one active variant'));
    expect(request).not.toHaveBeenCalledWith('/admin/download-assets', expect.anything());
  });
});
