import { Link } from "react-router-dom";
import { FaFacebookF, FaGithub, FaLinkedinIn, FaYoutube } from "react-icons/fa6";
import data from "../data/blog-posts.json";

const socialClass =
  "grid size-11 place-items-center rounded-xl border border-line bg-card text-lg transition hover:border-primary hover:bg-primary hover:text-white";

const headingClass =
  "mb-5 flex items-center gap-2.5 text-lg text-white after:h-0.5 after:w-10 after:bg-primary";

export default function Footer() {
  const { name, description, email, phone, social } = data.siteInfo;

  return (
    <footer className="mt-20 border-t border-line bg-[#050505] px-[8%] pb-6 pt-16 text-muted">
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
        <div>
          <Link to="/" className="flex items-center gap-3">
            <span className="grid size-12 place-items-center rounded-[14px] bg-primary text-xl font-extrabold text-white">
              {name.charAt(0)}
            </span>
            <strong className="text-[22px] text-white">{name}</strong>
          </Link>
          <p className="my-4 leading-8">{description}</p>

          <div className="flex gap-2.5">
            <a href={social.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className={socialClass}><FaFacebookF /></a>
            <a href={social.github} target="_blank" rel="noreferrer" aria-label="GitHub" className={socialClass}><FaGithub /></a>
            <a href={social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className={socialClass}><FaLinkedinIn /></a>
            <a href={social.youtube} target="_blank" rel="noreferrer" aria-label="YouTube" className={socialClass}><FaYoutube /></a>
          </div>
        </div>

        <div>
          <h4 className={headingClass}>استكشف</h4>
          <ul className="space-y-3">
            <li><Link to="/" className="transition hover:text-primary">الرئيسية</Link></li>
            <li><Link to="/blog" className="transition hover:text-primary">المدونة</Link></li>
            <li><Link to="/about" className="transition hover:text-primary">عني</Link></li>
          </ul>
        </div>

        <div>
          <h4 className={headingClass}>التصنيفات</h4>
          <ul className="space-y-3">
            {data.categories.map((c) => (
              <li key={c.name}>
                <Link
                  to={`/blog?category=${encodeURIComponent(c.name)}`}
                  className="transition hover:text-primary"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className={headingClass}>ابق على اطلاع</h4>
          <p className="mb-4 leading-8">اشترك للحصول على أحدث المقالات والتحديثات.</p>

          <div className="flex flex-col gap-2.5">
            <input
              type="text"
              placeholder="أدخل بريدك الإلكتروني"
              className="w-full rounded-2xl border border-line bg-card px-4 py-3.5 text-white outline-none placeholder:text-muted focus:border-primary"
            />
            <Link
              to="/"
              onClick={() => window.scrollTo(0, 0)}
              className="rounded-2xl bg-linear-to-br from-primary to-primary-dark px-6 py-3.5 text-center font-bold text-white"
            >
              اشترك
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-12 flex flex-wrap justify-between gap-3 border-t border-line pt-5 text-sm">
        <span>© {new Date().getFullYear()} {name}. جميع الحقوق محفوظة.</span>
        <span className="flex flex-wrap gap-4"><span dir="ltr">{phone}</span><a href={`mailto:${email}`} className="transition hover:text-primary">{email}</a></span>
      </div>
    </footer>
  );
}