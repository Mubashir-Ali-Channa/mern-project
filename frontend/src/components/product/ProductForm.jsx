import { useState } from "react";

const initial = {
  name: "",
  description: "",
  detailedDescription: "",
  price: 0,
  discountPrice: "",
  imagesText: "",
  category: "Shalwar Kameez",
  countInStock: 0,
  sizesText: "S,M,L,XL",
  colorsText: "Black,White",
  isBestSeller: false
};

const ProductForm = ({ onSubmit }) => {
  const [form, setForm] = useState(initial);

  const submitHandler = (e) => {
    e.preventDefault();
    const payload = {
      name: form.name,
      description: form.description,
      detailedDescription: form.detailedDescription,
      price: Number(form.price),
      discountPrice: form.discountPrice ? Number(form.discountPrice) : null,
      images: form.imagesText
        .split(",")
        .map((img) => img.trim())
        .filter(Boolean),
      category: form.category,
      countInStock: Number(form.countInStock),
      sizes: form.sizesText
        .split(",")
        .map((size) => size.trim().toUpperCase())
        .filter(Boolean),
      colors: form.colorsText
        .split(",")
        .map((color) => color.trim())
        .filter(Boolean),
      isBestSeller: form.isBestSeller
    };
    onSubmit(payload, () => setForm(initial));
  };

  return (
    <form onSubmit={submitHandler} className="card grid gap-3">
      <input
        className="input"
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        required
      />
      <textarea
        className="input"
        placeholder="Description"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
        required
      />
      <textarea
        className="input"
        placeholder="Detailed Description"
        value={form.detailedDescription}
        onChange={(e) => setForm({ ...form, detailedDescription: e.target.value })}
      />
      <input
        className="input"
        placeholder="Image URLs comma-separated (minimum 3)"
        value={form.imagesText}
        onChange={(e) => setForm({ ...form, imagesText: e.target.value })}
        required
      />
      <select
        className="input"
        value={form.category}
        onChange={(e) => setForm({ ...form, category: e.target.value })}
      >
        <option value="Shalwar Kameez">Shalwar Kameez</option>
        <option value="T-Shirts">T-Shirts</option>
        <option value="Hoodies">Hoodies</option>
        <option value="Pants">Pants</option>
        <option value="Shirts">Shirts</option>
        <option value="Jackets">Jackets</option>
      </select>
      <input
        className="input"
        type="number"
        placeholder="Price"
        value={form.price}
        onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
        required
      />
      <input
        className="input"
        type="number"
        placeholder="Discount Price (optional)"
        value={form.discountPrice}
        onChange={(e) => setForm({ ...form, discountPrice: e.target.value })}
      />
      <input
        className="input"
        placeholder="Sizes comma-separated (e.g. S,M,L,XL)"
        value={form.sizesText}
        onChange={(e) => setForm({ ...form, sizesText: e.target.value })}
        required
      />
      <input
        className="input"
        placeholder="Colors comma-separated (e.g. Black,White,Navy)"
        value={form.colorsText}
        onChange={(e) => setForm({ ...form, colorsText: e.target.value })}
        required
      />
      <input
        className="input"
        type="number"
        placeholder="Stock"
        value={form.countInStock}
        onChange={(e) => setForm({ ...form, countInStock: Number(e.target.value) })}
        required
      />
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={form.isBestSeller}
          onChange={(e) => setForm({ ...form, isBestSeller: e.target.checked })}
        />
        Mark as Best Seller
      </label>
      <button className="btn-primary" type="submit">
        Add Product
      </button>
    </form>
  );
};

export default ProductForm;
