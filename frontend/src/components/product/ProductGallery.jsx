import { useState } from "react";
import { getCategoryFallbackImages } from "../../utils/productImageFallbacks";

const ProductGallery = ({ images = [], category = "T-Shirts" }) => {
  const [active, setActive] = useState(images[0]);
  const fallbackImages = getCategoryFallbackImages(category);
  const safeImages = images.length ? images : fallbackImages;

  return (
    <div>
      <img
        src={active || safeImages[0]}
        alt="Product"
        className="h-[420px] w-full rounded-2xl object-cover"
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = fallbackImages[0];
        }}
      />
      <div className="mt-3 grid grid-cols-4 gap-2">
        {safeImages.map((img) => (
          <button
            key={img}
            className={`overflow-hidden rounded-xl border ${active === img ? "border-brand-600" : "border-slate-200 dark:border-slate-700"}`}
            onClick={() => setActive(img)}
          >
            <img
              src={img}
              alt="Thumbnail"
              className="h-20 w-full object-cover"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = fallbackImages[1];
              }}
            />
          </button>
        ))}
      </div>
    </div>
  );
};

export default ProductGallery;
