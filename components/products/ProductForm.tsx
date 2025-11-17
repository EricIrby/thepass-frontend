'use client';

import { useState, useEffect, FormEvent } from 'react';
import { frappeClient, Product } from '@/lib/frappe-client';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface ProductFormProps {
  productId?: string;
  mode: 'create' | 'edit';
}

interface FormData {
  product_code: string;
  product_name: string;
  category: string;
  primary_unit: string;
  valuation_rate: string;
  is_active: boolean;
}

const COMMON_UNITS = ['Each', 'Dozen', 'Box', 'Kg', 'Lb', 'L', 'Gallon', 'Case'];

export default function ProductForm({ productId, mode }: ProductFormProps) {
  const router = useRouter();
  const [formData, setFormData] = useState<FormData>({
    product_code: '',
    product_name: '',
    category: '',
    primary_unit: 'Each',
    valuation_rate: '',
    is_active: true,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(mode === 'edit');
  const [error, setError] = useState<string | null>(null);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (mode === 'edit' && productId) {
      loadProduct();
    }
  }, [mode, productId]);

  const loadProduct = async () => {
    if (!productId) return;

    try {
      setIsFetching(true);
      const product = await frappeClient.getProduct(productId);
      setFormData({
        product_code: product.product_code,
        product_name: product.product_name,
        category: product.category || '',
        primary_unit: product.primary_unit,
        valuation_rate: product.valuation_rate?.toString() || '',
        is_active: product.is_active === 1,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load product');
    } finally {
      setIsFetching(false);
    }
  };

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};

    if (!formData.product_code.trim()) {
      errors.product_code = 'Product code is required';
    }

    if (!formData.product_name.trim()) {
      errors.product_name = 'Product name is required';
    }

    if (!formData.primary_unit.trim()) {
      errors.primary_unit = 'Primary unit is required';
    }

    if (formData.valuation_rate && isNaN(parseFloat(formData.valuation_rate))) {
      errors.valuation_rate = 'Valuation rate must be a number';
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const productData = {
        product_code: formData.product_code,
        product_name: formData.product_name,
        category: formData.category || undefined,
        primary_unit: formData.primary_unit,
        valuation_rate: formData.valuation_rate ? parseFloat(formData.valuation_rate) : undefined,
        is_active: formData.is_active ? 1 : 0,
      };

      if (mode === 'create') {
        const newProduct = await frappeClient.createProduct(productData);
        router.push(`/products/${newProduct.name}`);
      } else if (mode === 'edit' && productId) {
        await frappeClient.updateProduct(productId, productData);
        router.push(`/products/${productId}`);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save product');
      setIsLoading(false);
    }
  };

  const handleChange = (field: keyof FormData, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear validation error for this field
    if (validationErrors[field]) {
      setValidationErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  if (isFetching) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-12 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading product...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <Link
          href={mode === 'edit' && productId ? `/products/${productId}` : '/products'}
          className="text-blue-600 dark:text-blue-400 hover:underline"
        >
          ← Back to {mode === 'edit' ? 'Product' : 'Products'}
        </Link>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
        {/* Form Header */}
        <div className="border-b border-gray-200 dark:border-gray-700 p-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            {mode === 'create' ? 'Create New Product' : 'Edit Product'}
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            {mode === 'create'
              ? 'Add a new product to your catalog'
              : 'Update product information'}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Error Message */}
          {error && (
            <div className="bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-200 px-4 py-3 rounded">
              {error}
            </div>
          )}

          {/* Product Code */}
          <div>
            <label
              htmlFor="product_code"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
            >
              Product Code <span className="text-red-500">*</span>
            </label>
            <input
              id="product_code"
              type="text"
              value={formData.product_code}
              onChange={(e) => handleChange('product_code', e.target.value)}
              disabled={mode === 'edit'} // Can't change code in edit mode
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white ${
                validationErrors.product_code
                  ? 'border-red-500'
                  : 'border-gray-300 dark:border-gray-600'
              } ${mode === 'edit' ? 'bg-gray-100 dark:bg-gray-800 cursor-not-allowed' : ''}`}
              placeholder="e.g., PROD-001"
            />
            {validationErrors.product_code && (
              <p className="text-red-500 text-sm mt-1">{validationErrors.product_code}</p>
            )}
          </div>

          {/* Product Name */}
          <div>
            <label
              htmlFor="product_name"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
            >
              Product Name <span className="text-red-500">*</span>
            </label>
            <input
              id="product_name"
              type="text"
              value={formData.product_name}
              onChange={(e) => handleChange('product_name', e.target.value)}
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white ${
                validationErrors.product_name
                  ? 'border-red-500'
                  : 'border-gray-300 dark:border-gray-600'
              }`}
              placeholder="e.g., Premium Coffee Beans"
            />
            {validationErrors.product_name && (
              <p className="text-red-500 text-sm mt-1">{validationErrors.product_name}</p>
            )}
          </div>

          {/* Category */}
          <div>
            <label
              htmlFor="category"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
            >
              Category
            </label>
            <input
              id="category"
              type="text"
              value={formData.category}
              onChange={(e) => handleChange('category', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
              placeholder="e.g., Beverages, Food, Supplies"
            />
          </div>

          {/* Primary Unit */}
          <div>
            <label
              htmlFor="primary_unit"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
            >
              Primary Unit <span className="text-red-500">*</span>
            </label>
            <select
              id="primary_unit"
              value={formData.primary_unit}
              onChange={(e) => handleChange('primary_unit', e.target.value)}
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white ${
                validationErrors.primary_unit
                  ? 'border-red-500'
                  : 'border-gray-300 dark:border-gray-600'
              }`}
            >
              {COMMON_UNITS.map((unit) => (
                <option key={unit} value={unit}>
                  {unit}
                </option>
              ))}
            </select>
            {validationErrors.primary_unit && (
              <p className="text-red-500 text-sm mt-1">{validationErrors.primary_unit}</p>
            )}
          </div>

          {/* Valuation Rate */}
          <div>
            <label
              htmlFor="valuation_rate"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
            >
              Valuation Rate (USD)
            </label>
            <input
              id="valuation_rate"
              type="number"
              step="0.01"
              value={formData.valuation_rate}
              onChange={(e) => handleChange('valuation_rate', e.target.value)}
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white ${
                validationErrors.valuation_rate
                  ? 'border-red-500'
                  : 'border-gray-300 dark:border-gray-600'
              }`}
              placeholder="0.00"
            />
            {validationErrors.valuation_rate && (
              <p className="text-red-500 text-sm mt-1">{validationErrors.valuation_rate}</p>
            )}
          </div>

          {/* Active Status */}
          <div className="flex items-center">
            <input
              id="is_active"
              type="checkbox"
              checked={formData.is_active}
              onChange={(e) => handleChange('is_active', e.target.checked)}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <label
              htmlFor="is_active"
              className="ml-2 text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Active (Product is available for use)
            </label>
          </div>

          {/* Form Actions */}
          <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium py-2 px-4 rounded-lg transition-colors"
            >
              {isLoading ? 'Saving...' : mode === 'create' ? 'Create Product' : 'Update Product'}
            </button>
            <Link
              href={mode === 'edit' && productId ? `/products/${productId}` : '/products'}
              className="flex-1 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-900 dark:text-white font-medium py-2 px-4 rounded-lg transition-colors text-center"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
