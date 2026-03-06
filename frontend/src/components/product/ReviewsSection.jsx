const ReviewsSection = ({ reviews = [] }) => {
  return (
    <section className="card">
      <h3 className="text-xl font-semibold">Customer Reviews</h3>
      {reviews.length === 0 ? (
        <p className="mt-3 text-slate-500 dark:text-slate-400">No reviews yet.</p>
      ) : (
        <div className="mt-4 space-y-4">
          {reviews.map((review, idx) => (
            <div key={`${review.name}-${idx}`} className="border-b border-slate-200 pb-3 dark:border-slate-700">
              <div className="flex items-center justify-between">
                <p className="font-medium">{review.name}</p>
                <p className="text-sm text-amber-500">{review.rating} / 5</p>
              </div>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{review.comment}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default ReviewsSection;
