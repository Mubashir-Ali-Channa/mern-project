import { useState } from "react";
import useAuth from "../../hooks/useAuth";
import useTheme from "../../hooks/useTheme";
import toast from "react-hot-toast";

const ProfilePage = () => {
  const { user, updateProfile } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const [name, setName] = useState(user?.name || "");
  const [password, setPassword] = useState("");

  const submitHandler = async (e) => {
    e.preventDefault();
    await updateProfile({ name, password: password || undefined });
    toast.success("Profile updated");
    setPassword("");
  };

  return (
    <section className="section-shell">
      <div className="app-container">
      <h1 className="mb-6 text-4xl font-bold">Profile Settings</h1>
      <form className="card grid max-w-2xl gap-3" onSubmit={submitHandler}>
        <input className="input" value={name} onChange={(e) => setName(e.target.value)} required />
        <input className="input" value={user?.email || ""} readOnly />
        <input
          className="input"
          type="password"
          placeholder="New password (optional)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="btn-primary" type="submit">
          Update Profile
        </button>
      </form>

      <div className="card mt-4 max-w-2xl">
        <h3 className="text-lg font-semibold">Appearance</h3>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Switch the entire storefront theme.</p>
        <button
          type="button"
          onClick={toggleTheme}
          className="mt-4 flex w-fit items-center gap-3 rounded-full border border-slate-300 px-3 py-2 transition duration-300 dark:border-slate-700"
        >
          <span className="text-sm font-medium">{isDark ? "Dark Mode" : "Light Mode"}</span>
          <span
            className={`relative h-6 w-11 rounded-full transition duration-300 ${
              isDark ? "bg-brand-600" : "bg-slate-300"
            }`}
          >
            <span
              className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition duration-300 ${
                isDark ? "left-5" : "left-0.5"
              }`}
            />
          </span>
        </button>
      </div>
      </div>
    </section>
  );
};

export default ProfilePage;
