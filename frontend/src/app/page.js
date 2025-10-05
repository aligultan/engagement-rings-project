'use client';
import { useState, useEffect } from 'react';
import { fetchProducts } from '@/services/api';
import ProductCarousel from '@/components/ProductCarousel';
import FilterBar from '@/components/FilterBar';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async (filters = {}) => {
    try {
      setLoading(true);
      const cleanFilters = Object.fromEntries(
        Object.entries(filters).filter(([_, value]) => value !== '')
      );
      const data = await fetchProducts(cleanFilters);
      setProducts(data.products);
      setError(null);
    } catch (err) {
      setError('Failed to load products');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (newFilters) => {
    loadProducts(newFilters);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
          <p className="mt-4 text-gray-600 avenir-book-14">Loading...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <p className="text-red-600 avenir-book-14">{error}</p>
          <button onClick={() => loadProducts()} className="mt-4 px-6 py-2 bg-black text-white rounded">Retry</button>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-white py-12">
      <div className="container mx-auto px-6 max-w-[1600px]">
        <div className="mb-10">
          <h1 className="avenir-book-45 text-black">Product List</h1>
        </div>

        <FilterBar onFilterChange={handleFilterChange} />

        {products.length > 0 ? (
          <>
            <ProductCarousel products={products} />
            <div className="mt-8 text-center">
              <p className="avenir-book-14 text-gray-600">Showing {products.length} products</p>
            </div>
          </>
        ) : (
          <div className="text-center py-12">
            <p className="avenir-book-14 text-gray-600">No products found with current filters.</p>
          </div>
        )}
      </div>
    </main>
  );
}