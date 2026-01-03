import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Smartphone, Headphones, Keyboard, Mouse, Laptop, Cable } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { ProductCard } from '@/components/product/ProductCard';
import { ProductGridSkeleton, BannerSkeleton, CategoryCardSkeleton } from '@/components/skeletons/ProductSkeletons';
import { Button } from '@/components/ui/button';
import { categories, getFeaturedProducts, getNewProducts } from '@/data/products';

const categoryIcons: Record<string, React.ReactNode> = {
  'Smartphone': <Smartphone className="h-8 w-8" />,
  'Headphones': <Headphones className="h-8 w-8" />,
  'Keyboard': <Keyboard className="h-8 w-8" />,
  'Mouse': <Mouse className="h-8 w-8" />,
  'Laptop': <Laptop className="h-8 w-8" />,
  'Cable': <Cable className="h-8 w-8" />,
};

const HomePage = () => {
  const [isLoading, setIsLoading] = useState(true);
  const featuredProducts = getFeaturedProducts();
  const newProducts = getNewProducts();

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Layout>
      {/* Hero Banner */}
      <section className="container py-6">
        {isLoading ? (
          <BannerSkeleton />
        ) : (
          <div className="relative rounded-2xl overflow-hidden gradient-hero text-primary-foreground">
            <div className="relative z-10 p-8 md:p-12 lg:p-16">
              <h1 className="text-3xl md:text-5xl font-bold mb-4 animate-fade-in">
                Công nghệ đỉnh cao<br />Giá cả hợp lý
              </h1>
              <p className="text-lg md:text-xl opacity-90 mb-6 max-w-xl animate-fade-in">
                Khám phá bộ sưu tập điện thoại, laptop, phụ kiện chính hãng với ưu đãi lên đến 30%
              </p>
              <Button size="lg" variant="secondary" className="animate-fade-in" asChild>
                <Link to="/products">
                  Khám phá ngay <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        )}
      </section>

      {/* Categories */}
      <section className="container py-8">
        <h2 className="text-2xl font-bold mb-6">Danh mục sản phẩm</h2>
        {isLoading ? (
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
            {Array.from({ length: 6 }).map((_, i) => <CategoryCardSkeleton key={i} />)}
          </div>
        ) : (
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
            {categories.map((category, index) => (
              <Link
                key={category.id}
                to={`/products?category=${category.slug}`}
                className="flex flex-col items-center p-4 md:p-6 rounded-xl border border-border bg-card hover:border-primary hover:shadow-lg transition-all duration-300 group animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="text-primary mb-3 group-hover:scale-110 transition-transform">
                  {categoryIcons[category.icon]}
                </div>
                <span className="text-sm font-medium text-center">{category.name}</span>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Featured Products */}
      <section className="container py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Sản phẩm nổi bật</h2>
          <Button variant="ghost" asChild>
            <Link to="/products">Xem tất cả <ArrowRight className="ml-1 h-4 w-4" /></Link>
          </Button>
        </div>
        {isLoading ? (
          <ProductGridSkeleton count={4} />
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {featuredProducts.slice(0, 4).map((product, index) => (
              <div key={product.id} className="animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* New Products */}
      <section className="container py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Sản phẩm mới</h2>
          <Button variant="ghost" asChild>
            <Link to="/products?sort=newest">Xem tất cả <ArrowRight className="ml-1 h-4 w-4" /></Link>
          </Button>
        </div>
        {isLoading ? (
          <ProductGridSkeleton count={4} />
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {newProducts.slice(0, 4).map((product, index) => (
              <div key={product.id} className="animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}
      </section>
    </Layout>
  );
};

export default HomePage;
