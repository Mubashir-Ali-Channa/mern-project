import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="mt-10 w-full bg-slate-950 text-slate-200">
      <div className="app-container grid gap-10 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <h4 className="text-3xl font-bold text-white">Smart Cart</h4>
          <p className="mt-3 max-w-md text-sm text-slate-400">
            Premium South Asian fashion house blending heritage silhouettes with contemporary expression.
          </p>
          <div className="mt-4 flex gap-2 text-sm">
            <span className="rounded-full border border-slate-700 px-3 py-1">Instagram</span>
            <span className="rounded-full border border-slate-700 px-3 py-1">Facebook</span>
            <span className="rounded-full border border-slate-700 px-3 py-1">TikTok</span>
          </div>
        </div>

        <div>
          <h4 className="text-lg font-semibold text-white">Quick Links</h4>
          <ul className="mt-3 space-y-2 text-sm text-slate-400">
            <li><Link to="/about" className="hover:text-white">About</Link></li>
            <li><Link to="/faq" className="hover:text-white">FAQ</Link></li>
            <li><Link to="/support" className="hover:text-white">Support</Link></li>
            <li><Link to="/shipping-policy" className="hover:text-white">Shipping Policy</Link></li>
            <li><Link to="/returns-refunds" className="hover:text-white">Returns & Refunds</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-semibold text-white">Newsletter</h4>
          <p className="mt-3 text-sm text-slate-400">Get festive drops and private sale alerts.</p>
          <div className="mt-3 flex gap-2">
            <input className="input border-slate-700 bg-slate-900 text-sm" placeholder="Email address" />
            <button className="btn-primary">Join</button>
          </div>
          <p className="mt-3 text-xs text-slate-500">support@zariyaatelier.com</p>
        </div>
      </div>

      <p className="border-t border-slate-800 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Smart Cart. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
