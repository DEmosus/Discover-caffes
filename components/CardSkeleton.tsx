const CardSkeleton = () => (
  <div className="glass rounded-2xl overflow-hidden animate-pulse">
    <div className="aspect-[5/3] bg-white/20" />
    <div className="px-4 py-3">
      <div className="h-4 bg-white/20 rounded w-3/4" />
    </div>
  </div>
);

export const CardGridSkeleton = ({ count = 6 }: { count?: number }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
    {Array.from({ length: count }).map((_, i) => (
      <CardSkeleton key={i} />
    ))}
  </div>
);

export default CardSkeleton;
