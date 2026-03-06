import { Link } from "react-router-dom";

const NotFound = () => (
  <section className="app-container py-20 text-center">
    <h1 className="text-6xl font-bold text-brand-600">404</h1>
    <p className="mt-4 text-slate-500 dark:text-slate-400">The page you are looking for does not exist.</p>
    <Link to="/" className="btn-primary mt-6 inline-block">
      Back to Home
    </Link>
  </section>
);

export default NotFound;
