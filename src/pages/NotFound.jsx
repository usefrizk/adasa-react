import { Link } from "react-router-dom";
import data from "../data/blog-posts.json";
import { FaRegFrown, FaHome, FaRegNewspaper } from "react-icons/fa";

export default function NotFound() {
  return (
    <section className="bg-[radial-gradient(circle_at_50%_35%,rgba(20,184,166,0.12),transparent_60%)] px-4 pb-6 pt-10 text-center">
      <title>{`الصفحة غير موجودة | ${data.siteInfo.name}`}</title>

      <h1 className="bg-linear-to-br from-primary to-[#38bdf8] bg-clip-text text-[length:clamp(110px,18vw,200px)] font-extrabold leading-[1.1] text-transparent">
        404
      </h1>

      <div className="relative mx-auto mb-9 mt-6 grid size-[200px] place-items-center rounded-full border border-primary/30 bg-primary/12 text-[76px] text-primary before:absolute before:-right-2 before:-top-[22px] before:size-[38px] before:rounded-full before:bg-primary after:absolute after:-bottom-1.5 after:-left-1.5 after:size-7 after:rounded-full after:bg-[#38bdf8]">
        <FaRegFrown />
      </div>

      <h2 className="mb-3.5 text-3xl font-bold md:text-4xl">عفواً! الصفحة غير موجودة</h2>
      <p className="mx-auto mb-8 max-w-[560px] text-lg leading-9 text-muted">
        الصفحة التي تبحث عنها غير موجودة أو تم نقلها. دعنا نعيدك إلى المسار الصحيح.
      </p>

      <div className="flex flex-wrap justify-center gap-3.5">
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 rounded-full bg-linear-to-br from-primary to-primary-dark px-7 py-3.5 font-bold text-white transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/35"
        >
          <FaHome /> الذهاب للرئيسية
        </Link>
        <Link
          to="/blog"
          className="inline-flex items-center gap-2.5 rounded-full border border-line px-7 py-3.5 font-bold transition hover:border-primary hover:text-primary"
        >
          <FaRegNewspaper /> تصفح المقالات
        </Link>
      </div>

      <div className="mx-auto mt-14 flex max-w-[840px] flex-wrap items-center justify-center gap-5 border-t border-line pt-9">
        <span className="basis-full text-muted">قد تجد هذه مفيدة:</span>
        <Link to="/blog" className="text-primary hover:underline">المدونة</Link>
        <span className="text-muted">·</span>
        <Link to="/about" className="text-primary hover:underline">عني</Link>
      </div>
    </section>
  );
}