'use client';

import { useState, useEffect } from 'react';
import { frappeClient, Product } from '@/lib/frappe-client';
import Link from 'next/link';

interface ProductDetailProps {
  productId: string;
}

export default function ProductDetail({ productId }: ProductDetailProps) {
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadProduct();
  }, [productId]);

  const loadProduct = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await frappeClient.getProduct(productId);
      setProduct(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load product');
      console.error('Error loading product:', err);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-12 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading product...</p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <Link
            href="/products"
            className="text-blue-600 dark:text-blue-400 hover:underline"
          >
            ← Back to Products
          </Link>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-12 text-center">
          <div className="text-red-500 text-5xl mb-4">⚠️</div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Error Loading Product
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            {error || 'Product not found'}
          </p>
          <button
            onClick={loadProduct}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <Link
          href="/products"
          className="text-blue-600 dark:text-blue-400 hover:underline"
        >
          ← Back to Products
        </Link>
        <Link
          href={`/products/${productId}/edit`}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Edit Product
        </Link>
      </div>

      {/* Product Info Card */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
        {/* Header Section */}
        <div className="border-b border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                {product.product_name}
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Code: <span className="font-mono">{product.product_code}</span>
              </p>
            </div>
            <span
              className={`px-3 py-1 text-sm font-medium rounded-full ${
                product.is_active
                  ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                  : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
              }`}
            >
              {product.is_active ? 'Active' : 'Inactive'}
            </span>
          </div>
        </div>

        {/* Details Section */}
        <div className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Product Details
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-3">
                Basic Information
              </h3>
              <div className="space-y-3">
                <div>
                  <span className="text-sm text-gray-500 dark:text-gray-500">
                    Product Name
                  </span>
                  <p className="text-gray-900 dark:text-white font-medium">
                    {product.product_name}
                  </p>
                </div>
                <div>
                  <span className="text-sm text-gray-500 dark:text-gray-500">
                    Product Code
                  </span>
                  <p className="text-gray-900 dark:text-white font-medium font-mono">
                    {product.product_code}
                  </p>
                </div>
                <div>
                  <span className="text-sm text-gray-500 dark:text-gray-500">
                    Category
                  </span>
                  <p className="text-gray-900 dark:text-white font-medium">
                    {product.category || 'Not set'}
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-3">
                Inventory & Pricing
              </h3>
              <div className="space-y-3">
                <div>
                  <span className="text-sm text-gray-500 dark:text-gray-500">
                    Primary Unit
                  </span>
                  <p className="text-gray-900 dark:text-white font-medium">
                    {product.primary_unit}
                  </p>
                </div>
                <div>
                  <span className="text-sm text-gray-500 dark:text-gray-500">
                    Valuation Rate
                  </span>
                  <p className="text-gray-900 dark:text-white font-medium">
                    {product.valuation_rate
                      ? `$${product.valuation_rate.toFixed(2)}`
                      : 'Not set'}
                  </p>
                </div>
                <div>
                  <span className="text-sm text-gray-500 dark:text-gray-500">
                    Status
                  </span>
                  <p className="text-gray-900 dark:text-white font-medium">
                    {product.is_active ? 'Active' : 'Inactive'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Inventory Section Placeholder */}
        <div className="border-t border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Current Inventory
          </h2>
          <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-6 text-center">
            <p className="text-gray-600 dark:text-gray-400">
              Inventory balances will be displayed here
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
              Coming in BLK-MVP-09
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
