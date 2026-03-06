import { useEffect, useState } from "react";
import ProductForm from "../../components/product/ProductForm";
import {
  createProductApi,
  deleteProductApi,
  getAdminProductsApi,
  updateProductApi
} from "../../api/productApi";
import AdminLayout from "../../components/admin/AdminLayout";
import toast from "react-hot-toast";

const AdminProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState("");
  const [editingPrice, setEditingPrice] = useState("");

  const loadProducts = async () => {
    const { data } = await getAdminProductsApi();
    setProducts(data);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const addProduct = async (form, reset) => {
    try {
      setSaving(true);
      await createProductApi(form);
      reset();
      await loadProducts();
      toast.success("Product added");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to add product");
    } finally {
      setSaving(false);
    }
  };

  const updateProduct = async (id) => {
    await updateProductApi(id, { price: Number(editingPrice) });
    await loadProducts();
    setEditingId("");
    setEditingPrice("");
    toast.success("Product updated");
  };

  const deleteProduct = async (id) => {
    await deleteProductApi(id);
    await loadProducts();
    toast.success("Product deleted");
  };

  return (
    <AdminLayout title="Manage Products" subtitle="Add, update pricing, and remove catalog items.">
      <div>
        <ProductForm onSubmit={addProduct} saving={saving} />
        <div className="mt-6 grid gap-3">
          {products.map((product) => (
            <div className="card" key={product._id}>
              <h4 className="font-semibold">{product.name}</h4>
              <p className="mt-1">
                ${Number(product.discountPrice || product.price).toFixed(2)} | Stock: {product.countInStock}
              </p>
              <div className="mt-3 flex gap-2">
                {editingId === product._id ? (
                  <>
                    <input
                      className="input max-w-28"
                      type="number"
                      value={editingPrice}
                      onChange={(e) => setEditingPrice(e.target.value)}
                    />
                    <button className="btn-secondary" onClick={() => updateProduct(product._id)}>
                      Save
                    </button>
                    <button className="btn-secondary" onClick={() => setEditingId("")}>
                      Cancel
                    </button>
                  </>
                ) : (
                  <button
                    className="btn-secondary"
                    onClick={() => {
                      setEditingId(product._id);
                      setEditingPrice(String(product.discountPrice || product.price));
                    }}
                  >
                    Edit Price
                  </button>
                )}
                <button className="rounded-xl bg-red-500 px-4 py-2 text-white" onClick={() => deleteProduct(product._id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminProductsPage;
