import { NavLink, Link } from "react-router-dom";
import { FiSearch } from "react-icons/fi";
import data from "../data/blog-posts.json";
import logo from "../assets/blog-logo.png";

const linkClass = ({ isActive }) =>
  `rounded-full px-3 py-2 text-sm font-medium transition sm:px-6 sm:py-2.5 sm:text-base ${
    isActive ? "bg-primary text-white" : "text-muted hover:text-white"
  }`;

export default function Navbar() {
  const { name, tagline } = data.siteInfo;

  return (
    <header className="sticky top-0 z-50 flex items-center justify-between gap-4 border-b border-line bg-bg/85 px-4 py-3 backdrop-blur-md lg:px-[8%]">
      <Link to="/" className="flex items-center gap-3">
      <img src={logo} alt={name} className="size-12 object-contain" />
        <span className="hidden flex-col leading-tight sm:flex">
          <strong className="text-[22px]">{name}</strong>
          <small className="hidden text-[13px] text-primary lg:block">{tagline}</small>
        </span>
      </Link>

      <nav className="flex gap-1 rounded-full border border-line bg-card p-1.5">
        <NavLink to="/" end className={linkClass}>الرئيسية</NavLink>
        <NavLink to="/blog" className={linkClass}>المدونة</NavLink>
        <NavLink to="/about" className={linkClass}>عني</NavLink>
      </nav>

      <div className="flex items-center gap-4">
        <Link to="/blog" aria-label="بحث" className="text-2xl text-muted transition hover:text-white">
          <FiSearch />
        </Link>
        <Link
          to="/blog"
          className="hidden rounded-full bg-linear-to-br from-primary to-primary-dark px-7 py-3.5 font-bold text-white transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/35 lg:inline-block"
        >
          ابدأ القراءة
        </Link>
      </div>
    </header>
  );
}