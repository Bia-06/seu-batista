'use client';

import { useState, useEffect, useMemo, useCallback, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { categories, products, getProductsByCategory, searchProducts, getProductById } from '@/data/menu';
import { Product } from '@/types/menu';
import { CategoryNav, ProductCard, ProductModal, SearchBar } from '@/components/menu';

function CardapioContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('categoria');
  const productParam = searchParams.get('produto');

  const [activeCategory, setActiveCategory] = useState(categoryParam || categories[0]?.id || 'lanches');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Handle URL parameters
  useEffect(() => {
    if (categoryParam) {
      setActiveCategory(categoryParam);
    }
    if (productParam) {
      const product = getProductById(productParam);
      if (product) {
        setSelectedProduct(product);
        setIsModalOpen(true);
        setActiveCategory(product.categoryId);
      }
    }
  }, [categoryParam, productParam]);

  // Filter products
  const filteredProducts = useMemo(() => {
    if (searchQuery.trim()) {
      return searchProducts(searchQuery);
    }
    return getProductsByCategory(activeCategory);
  }, [activeCategory, searchQuery]);

  // Group products by category when searching
  const groupedProducts = useMemo(() => {
    if (!searchQuery.trim()) return null;

    const groups: Record<string, Product[]> = {};
    filteredProducts.forEach((product) => {
      if (!groups[product.categoryId]) {
        groups[product.categoryId] = [];
      }
      groups[product.categoryId].push(product);
    });
    return groups;
  }, [filteredProducts, searchQuery]);

  const handleProductClick = useCallback((product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  }, []);

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
  }, []);

  const handleCategoryChange = useCallback((categoryId: string) => {
    setActiveCategory(categoryId);
    setSearchQuery('');
  }, []);

  const activeCategories = categories.filter((cat) => cat.active).sort((a, b) => a.order - b.order);

  return (
    <>
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-red-600 to-orange-500 text-white py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Nosso Cardápio</h1>
          <p className="text-red-100">
            Escolha seus favoritos e faça seu pedido pelo WhatsApp
          </p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <SearchBar onSearch={handleSearch} />
        </div>
      </div>

      {/* Category Navigation - only show when not searching */}
      {!searchQuery && (
        <CategoryNav
          categories={activeCategories}
          activeCategory={activeCategory}
          onCategoryChange={handleCategoryChange}
        />
      )}

      {/* Products */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {searchQuery && (
          <div className="mb-6">
            <p className="text-gray-600">
              {filteredProducts.length === 0 ? (
                <>Nenhum resultado para &quot;{searchQuery}&quot;</>
              ) : (
                <>
                  {filteredProducts.length} resultado
                  {filteredProducts.length !== 1 ? 's' : ''} para &quot;
                  {searchQuery}&quot;
                </>
              )}
            </p>
          </div>
        )}

        {/* Show grouped by category when searching */}
        {groupedProducts ? (
          <div className="space-y-10">
            {Object.entries(groupedProducts).map(([categoryId, categoryProducts]) => {
              const category = categories.find((c) => c.id === categoryId);
              if (!category) return null;

              return (
                <div key={categoryId}>
                  <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <span>{category.icon}</span>
                    {category.name}
                  </h2>
                  <div className="grid gap-4 md:grid-cols-2">
                    {categoryProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        onClick={() => handleProductClick(product)}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          // Show single category
          <>
            {filteredProducts.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">
                  {activeCategories.find((c) => c.id === activeCategory)?.icon || '🍽️'}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Nenhum item disponível
                </h3>
                <p className="text-gray-500">
                  Esta categoria está sem itens no momento.
                </p>
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onClick={() => handleProductClick(product)}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* Product Modal */}
      <ProductModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </>
  );
}

export default function CardapioPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
      </div>
    }>
      <CardapioContent />
    </Suspense>
  );
}
