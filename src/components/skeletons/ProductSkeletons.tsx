import { cn } from '@/lib/utils';

interface ProductCardSkeletonProps {
  className?: string;
}

export const ProductCardSkeleton = ({ className }: ProductCardSkeletonProps) => {
  return (
    <div className={cn('rounded-lg border border-border bg-card overflow-hidden', className)}>
      <div className="aspect-square animate-shimmer" />
      <div className="p-4 space-y-3">
        <div className="h-4 w-3/4 rounded animate-shimmer" />
        <div className="h-3 w-1/2 rounded animate-shimmer" />
        <div className="flex justify-between items-center pt-2">
          <div className="h-5 w-1/3 rounded animate-shimmer" />
          <div className="h-8 w-8 rounded animate-shimmer" />
        </div>
      </div>
    </div>
  );
};

export const ProductGridSkeleton = ({ count = 8 }: { count?: number }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
};

export const ProductDetailSkeleton = () => {
  return (
    <div className="grid md:grid-cols-2 gap-8">
      {/* Image gallery skeleton */}
      <div className="space-y-4">
        <div className="aspect-square rounded-lg animate-shimmer" />
        <div className="flex gap-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="w-20 h-20 rounded animate-shimmer" />
          ))}
        </div>
      </div>

      {/* Product info skeleton */}
      <div className="space-y-6">
        <div className="space-y-3">
          <div className="h-8 w-3/4 rounded animate-shimmer" />
          <div className="h-4 w-1/4 rounded animate-shimmer" />
        </div>
        <div className="h-10 w-1/3 rounded animate-shimmer" />
        <div className="space-y-2">
          <div className="h-4 w-full rounded animate-shimmer" />
          <div className="h-4 w-full rounded animate-shimmer" />
          <div className="h-4 w-2/3 rounded animate-shimmer" />
        </div>
        <div className="flex gap-4 pt-4">
          <div className="h-12 flex-1 rounded animate-shimmer" />
          <div className="h-12 flex-1 rounded animate-shimmer" />
        </div>
      </div>
    </div>
  );
};

export const CategoryCardSkeleton = () => {
  return (
    <div className="flex flex-col items-center p-6 rounded-lg border border-border">
      <div className="h-12 w-12 rounded-full animate-shimmer mb-3" />
      <div className="h-4 w-20 rounded animate-shimmer" />
    </div>
  );
};

export const BannerSkeleton = () => {
  return (
    <div className="w-full aspect-[21/9] md:aspect-[3/1] rounded-xl animate-shimmer" />
  );
};

export const CartItemSkeleton = () => {
  return (
    <div className="flex gap-4 p-4 border-b border-border">
      <div className="w-20 h-20 rounded animate-shimmer" />
      <div className="flex-1 space-y-2">
        <div className="h-4 w-3/4 rounded animate-shimmer" />
        <div className="h-4 w-1/4 rounded animate-shimmer" />
        <div className="h-8 w-1/3 rounded animate-shimmer" />
      </div>
    </div>
  );
};
