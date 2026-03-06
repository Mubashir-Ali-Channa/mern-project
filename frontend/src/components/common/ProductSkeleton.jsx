const ProductSkeleton = () => {
  return (
    <div className="card animate-pulse">
      <div className="h-48 rounded-xl bg-slate-200 dark:bg-slate-800" />
      <div className="mt-4 h-4 w-2/3 rounded bg-slate-200 dark:bg-slate-800" />
      <div className="mt-2 h-4 w-1/3 rounded bg-slate-200 dark:bg-slate-800" />
      <div className="mt-4 h-10 rounded-xl bg-slate-200 dark:bg-slate-800" />
    </div>
  );
};

export default ProductSkeleton;
