import { useMemo, useLayoutEffect } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { Loader2, Package } from 'lucide-react';
import { useProducts } from '@/hooks/useProducts';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { CategorySidebar } from '@/components/CategorySidebar';
import { ProductCard } from '@/components/ProductCard';
import { Pagination } from '@/components/Pagination';
import { CartPanel } from '@/components/CartPanel';
import { Breadcrumbs } from '@/components/Breadcrumbs';

const ITEMS_PER_PAGE = 12;

const Index = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { data: products = [], isLoading, error } = useProducts();

  const location = useLocation();
  const selectedCategory = searchParams.get('category');
  const selectedSubcategory = searchParams.get('subcategory');
  const searchQuery = searchParams.get('search') || '';
  const maxPrice = useMemo(() => products.reduce((max, product) => Math.max(max, product.price || 0), 100000), [products]);
  const minPrice = Math.min(maxPrice, Math.max(0, Number(searchParams.get('min')) || 0));
  const upperBound = Number(searchParams.get('max') ?? maxPrice);
  const highestPrice = Math.max(minPrice, Math.min(maxPrice, Number.isFinite(upperBound) ? upperBound : maxPrice));

  function updateFilters(changes: Record<string, string | null>) {
    const next = new URLSearchParams(searchParams);
    next.delete('page');
    for (const [key, value] of Object.entries(changes)) {
      if (value === null) next.delete(key);
      else next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  }

  useLayoutEffect(() => {
    if (isLoading || error) return;
    const productAnchor = window.history.state?.catalogAnchor;
    if (typeof productAnchor === 'string') {
      document.getElementById(productAnchor)?.scrollIntoView({ block: 'center' });
    }
  }, [location.key, isLoading, error]);

  // Filter products
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // Category filter
      if (selectedCategory && (product.category || 'Без категории') !== selectedCategory) return false;
      
      // Subcategory filter
      if (selectedSubcategory && product.subcategory !== selectedSubcategory) return false;
      
      // Price filter
      const price = product.price || 0;
      if (price < minPrice || price > highestPrice) return false;
      
      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const name = (product.name || '').toLowerCase();
        const description = (product.description || '').toLowerCase();
        const category = (product.category || '').toLowerCase();
        if (!name.includes(query) && !description.includes(query) && !category.includes(query)) {
          return false;
        }
      }
      
      return true;
    });
  }, [products, selectedCategory, selectedSubcategory, minPrice, highestPrice, searchQuery]);

  // Paginate
  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const requestedPage = Number(searchParams.get('page'));
  const currentPage = Math.max(1, Math.min(totalPages, Number.isSafeInteger(requestedPage) ? requestedPage : 1));
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // Breadcrumb items
  const breadcrumbItems = useMemo(() => {
    const items = [];
    if (searchQuery) {
      items.push({ label: `Поиск: "${searchQuery}"` });
    } else if (selectedCategory) {
      items.push({ label: selectedCategory, href: `/?category=${encodeURIComponent(selectedCategory)}` });
      if (selectedSubcategory) {
        items.push({ label: selectedSubcategory });
      }
    } else {
      items.push({ label: 'Каталог' });
    }
    return items;
  }, [selectedCategory, selectedSubcategory, searchQuery]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1">
        <div className="container py-6">
          {/* Breadcrumbs */}
          <Breadcrumbs items={breadcrumbItems} className="mb-6" />

          <div className="flex gap-6">
            {/* Sidebar */}
            <CategorySidebar
              products={products}
              selectedCategory={selectedCategory}
              selectedSubcategory={selectedSubcategory}
              priceRange={[minPrice, highestPrice]}
              maxPrice={maxPrice}
              onCategoryChange={(category, subcategory) => updateFilters({ category, subcategory })}
              onPriceChange={([min, max]) => updateFilters({
                min: min > 0 ? String(min) : null,
                max: max < maxPrice ? String(max) : null,
              })}
              onClear={() => updateFilters({ category: null, subcategory: null, min: null, max: null })}
            />

            {/* Products */}
            <div className="flex-1">
              {/* Results header */}
              <div className="flex items-center justify-between mb-6">
                <h1 className="text-xl font-semibold">
                  {searchQuery ? (
                    <>Результаты поиска: "{searchQuery}"</>
                  ) : selectedSubcategory ? (
                    selectedSubcategory
                  ) : selectedCategory ? (
                    selectedCategory
                  ) : (
                    'Все товары'
                  )}
                </h1>
                <span className="text-muted-foreground text-sm">
                  {filteredProducts.length} товаров
                </span>
              </div>

              {/* Loading */}
              {isLoading && (
                <div className="flex items-center justify-center py-20">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              )}

              {/* Error */}
              {error && (
                <div className="text-center py-20 text-destructive">
                  <p>Ошибка загрузки товаров</p>
                </div>
              )}

              {/* Empty state */}
              {!isLoading && !error && filteredProducts.length === 0 && (
                <div className="text-center py-20 text-muted-foreground">
                  <Package className="h-16 w-16 mx-auto mb-4 opacity-50" />
                  <p className="font-medium">Товары не найдены</p>
                  <p className="text-sm">Попробуйте изменить параметры фильтрации</p>
                </div>
              )}

              {/* Product grid */}
              {!isLoading && !error && paginatedProducts.length > 0 && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {paginatedProducts.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>

                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={(page) => {
                      updateFilters({ page: page > 1 ? String(page) : null });
                      window.scrollTo(0, 0);
                    }}
                  />
                </>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <CartPanel />
    </div>
  );
};

export default Index;
