/**
 * Simple Frappe API Client for MVP
 *
 * Provides basic methods to interact with Frappe backend APIs.
 * This is a minimal implementation for the MVP - no fancy features.
 */

const FRAPPE_API_BASE = process.env.NEXT_PUBLIC_FRAPPE_API_URL || 'http://localhost:8000';

interface LoginResponse {
  message: {
    access_token: string;
    refresh_token: string;
    token_type: string;
    expires_in: number;
    user: {
      email: string;
      full_name: string;
      user_image: string;
      companies: string[];
      roles: string[];
    };
  };
}

interface RefreshResponse {
  message: {
    access_token: string;
    token_type: string;
    expires_in: number;
  };
}

interface Product {
  name: string;
  product_code: string;
  product_name: string;
  category?: string;
  primary_unit: string;
  valuation_rate?: number;
  is_active: number;
}

interface InventoryBalance {
  product: string;
  product_name: string;
  department: string;
  quantity: number;
  unit: string;
  valuation_rate?: number;
}

class FrappeClient {
  private accessToken: string | null = null;
  private refreshToken: string | null = null;

  constructor() {
    // Load tokens from localStorage if available (client-side only)
    if (typeof window !== 'undefined') {
      this.accessToken = localStorage.getItem('access_token');
      this.refreshToken = localStorage.getItem('refresh_token');
    }
  }

  /**
   * Make authenticated request to Frappe API
   */
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${FRAPPE_API_BASE}/api/method/${endpoint}`;

    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    // Add Authorization header if we have a token
    if (this.accessToken) {
      headers['Authorization'] = `Bearer ${this.accessToken}`;
    }

    const response = await fetch(url, {
      ...options,
      headers,
    });

    if (!response.ok) {
      // If 401, try to refresh token
      if (response.status === 401 && this.refreshToken) {
        await this.refreshAccessToken();
        // Retry request with new token
        return this.request(endpoint, options);
      }

      const error = await response.json().catch(() => ({ message: response.statusText }));
      throw new Error(error.message || `HTTP ${response.status}`);
    }

    return response.json();
  }

  /**
   * Login with username and password
   */
  async login(username: string, password: string): Promise<LoginResponse['message']> {
    const response = await this.request<LoginResponse>('blkshp_os.api.auth.login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    });

    // Store tokens
    this.accessToken = response.message.access_token;
    this.refreshToken = response.message.refresh_token;

    if (typeof window !== 'undefined') {
      localStorage.setItem('access_token', this.accessToken);
      localStorage.setItem('refresh_token', this.refreshToken);
    }

    return response.message;
  }

  /**
   * Refresh access token
   */
  async refreshAccessToken(): Promise<void> {
    if (!this.refreshToken) {
      throw new Error('No refresh token available');
    }

    const response = await this.request<RefreshResponse>('blkshp_os.api.auth.refresh', {
      method: 'POST',
      body: JSON.stringify({ refresh_token: this.refreshToken }),
    });

    this.accessToken = response.message.access_token;

    if (typeof window !== 'undefined') {
      localStorage.setItem('access_token', this.accessToken);
    }
  }

  /**
   * Logout (clear tokens)
   */
  logout(): void {
    this.accessToken = null;
    this.refreshToken = null;

    if (typeof window !== 'undefined') {
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
    }
  }

  /**
   * Get user profile
   */
  async getProfile(): Promise<any> {
    const response = await this.request<{ message: any }>('blkshp_os.api.auth.profile');
    return response.message;
  }

  /**
   * List products
   */
  async getProducts(params?: {
    search?: string;
    category?: string;
    limit?: number;
  }): Promise<Product[]> {
    const queryParams = new URLSearchParams();
    if (params?.search) queryParams.append('search', params.search);
    if (params?.category) queryParams.append('category', params.category);
    if (params?.limit) queryParams.append('limit', params.limit.toString());

    const endpoint = `blkshp_os.api.inventory.list_products${queryParams.toString() ? `?${queryParams}` : ''}`;
    const response = await this.request<{ message: Product[] }>(endpoint);
    return response.message;
  }

  /**
   * Get single product
   */
  async getProduct(productId: string): Promise<Product> {
    const response = await this.request<{ message: Product }>(
      `blkshp_os.api.inventory.get_product?product_id=${productId}`
    );
    return response.message;
  }

  /**
   * Create product
   */
  async createProduct(productData: Partial<Product>): Promise<Product> {
    const response = await this.request<{ message: Product }>(
      'blkshp_os.api.inventory.create_product',
      {
        method: 'POST',
        body: JSON.stringify(productData),
      }
    );
    return response.message;
  }

  /**
   * Update product
   */
  async updateProduct(productId: string, productData: Partial<Product>): Promise<Product> {
    const response = await this.request<{ message: Product }>(
      'blkshp_os.api.inventory.update_product',
      {
        method: 'POST',
        body: JSON.stringify({ product_id: productId, ...productData }),
      }
    );
    return response.message;
  }

  /**
   * List inventory balances
   */
  async getInventoryBalances(params?: {
    department?: string;
    search?: string;
  }): Promise<InventoryBalance[]> {
    const queryParams = new URLSearchParams();
    if (params?.department) queryParams.append('department', params.department);
    if (params?.search) queryParams.append('search', params.search);

    const endpoint = `blkshp_os.api.inventory.list_inventory_balances${queryParams.toString() ? `?${queryParams}` : ''}`;
    const response = await this.request<{ message: InventoryBalance[] }>(endpoint);
    return response.message;
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    return this.accessToken !== null;
  }
}

// Export singleton instance
export const frappeClient = new FrappeClient();

// Export types
export type { Product, InventoryBalance, LoginResponse };
