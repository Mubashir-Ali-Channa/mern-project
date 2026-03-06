import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductApi, getRelatedProductsApi } from "../../api/productApi";
import { CartContext } from "../../context/CartContext";
import ProductGallery from "../../components/product/ProductGallery";
import ReviewsSection from "../../components/product/ReviewsSection";
import ProductCard from "../../components/product/ProductCard";
import toast from "react-hot-toast";

const ProductDetailsPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [qty, setQty] = useState(1);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const load = async () => {
      const [{ data }, relatedRes] = await Promise.all([
        getProductApi(id),
        getRelatedProductsApi(id).catch(() => ({ data: [] }))
      ]);
      setProduct(data);
      setRelated(relatedRes.data || []);
      setSelectedSize(data.sizes?.[0] || "");
      setSelectedColor(data.colors?.[0] || "");
    };
    load();
  }, [id]);

  if (!product) return <p>Loading...</p>;
  const finalPrice = product.discountPrice || product.price;

  return (
    <section className="section-shell">
      <div className="app-container space-y-10">
      <div className="grid gap-8 lg:grid-cols-2">
        <ProductGallery images={product.images} category={product.category} />

        <div className="space-y-4">
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">{product.category}</p>
          <p className="text-2xl font-bold text-brand-700 dark:text-brand-100">${finalPrice.toFixed(2)}</p>
          {product.discountPrice && (
            <p className="text-sm text-slate-400 line-through">Original: ${product.price.toFixed(2)}</p>
          )}
          <p className="leading-relaxed text-slate-600 dark:text-slate-300">
            {product.detailedDescription || product.description}
          </p>

          <div>
            <p className="mb-2 font-medium">Select Size</p>
            <div className="flex flex-wrap gap-2">
              {(product.sizes || []).map((size) => (
                <button
                  key={size}
                  className={`rounded-xl border px-3 py-2 ${
                    selectedSize === size
                      ? "border-brand-600 bg-brand-50 dark:bg-slate-800"
                      : "border-slate-300 dark:border-slate-700"
                  }`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 font-medium">Select Color</p>
            <div className="flex flex-wrap gap-2">
              {(product.colors || []).map((color) => (
                <button
                  key={color}
                  className={`rounded-xl border px-3 py-2 ${
                    selectedColor === color
                      ? "border-brand-600 bg-brand-50 dark:bg-slate-800"
                      : "border-slate-300 dark:border-slate-700"
                  }`}
                  onClick={() => setSelectedColor(color)}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <input
              className="input w-24"
              type="number"
              min={1}
              max={product.countInStock}
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
            />
            <button
              className="btn-primary"
              onClick={() => {
                addToCart(product, { quantity: qty, selectedSize, selectedColor });
                toast.success("Added to cart");
              }}
              disabled={product.countInStock < 1}
            >
              Add to Cart
            </button>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Rating: {product.rating} ({product.numReviews} reviews)
          </p>
        </div>
      </div>

      <ReviewsSection reviews={product.reviews} />

      <div>
        <h2 className="mb-4 text-2xl font-semibold">Related Products</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((item) => (
            <ProductCard key={item._id} product={item} onAdd={(p) => addToCart(p, 1)} />
          ))}
        </div>
      </div>
      </div>
    </section>
  );
};

export default ProductDetailsPage;
