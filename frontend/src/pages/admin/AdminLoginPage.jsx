import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import toast from "react-hot-toast";

const AdminLoginPage = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const { login } = useAuth();
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const data = await login(form);
      if (data.user.role !== "admin") {
        toast.error("Admin access required");
        return;
      }
      toast.success("Admin logged in");
      navigate("/admin");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Admin login failed");
    }
  };

  return (
    <section className="py-10">
      <h1 className="mb-6 text-3xl font-bold">Admin Login</h1>
      <form className="card mx-auto grid max-w-md gap-3" onSubmit={submitHandler}>
        <input
          className="input"
          type="email"
          placeholder="Admin email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <input
          className="input"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />
        <button className="btn-primary" type="submit">
          Login as Admin
        </button>
      </form>
    </section>
  );
};

export default AdminLoginPage;
