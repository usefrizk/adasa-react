import { useParams, Link } from "react-router-dom";
import {
  FaHome, FaChevronLeft, FaCalendarAlt, FaClock, FaCamera,
  FaTags, FaShareAlt, FaListUl, FaEnvelope, FaLink,
  FaWhatsapp, FaLinkedinIn, FaArrowLeft,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import data from "../data/blog-posts.json";
import NotFound from "./NotFound";
import PostCard from "../components/PostCard";

const boxClass = "rounded-[20px] border border-line bg-card p-6";
const boxTitle = "mb-5 flex items-center gap-3.5 text-xl font-bold";
const iconBox =
  "box-content rounded-xl border border-primary/35 bg-primary/12 p-[11px] text-lg text-primary";
const shareBtn =
  "grid size-[46px] cursor-pointer place-items-center rounded-xl border border-line bg-[#0f0f0f] text-lg text-muted transition hover:border-primary hover:bg-primary hover:text-white";

export default function BlogPost() {
  const { slug } = useParams();
  const post = data.posts.find((p) => p.slug === slug);

  if (!post) return <NotFound />;

  const blocks = post.content.split("\n\n");

  const headings = blocks
    .map((text, index) => ({ text, index }))
    .filter((b) => b.text.startsWith("## "))
    .map((b) => ({ id: `section-${b.index}`, title: b.text.slice(3) }));

  const related = data.posts
    .filter((p) => p.category === post.category && p.id !== post.id)
    .slice(0, 3);

  const date = new Date(post.date).toLocaleDateString("ar-EG", { dateStyle: "long" });
  const url = window.location.href;

  return (
    <>
      <title>{`${post.title} | ${data.siteInfo.name}`}</title>

      <section
        className="relative mb-10 flex min-h-[420px] items-end overflow-hidden rounded-[28px] border border-line bg-card bg-cover bg-center md:min-h-[520px]"
        style={{ backgroundImage: `url(${post.image})` }}
      >
        <div className="absolute inset-0 bg-linear-to-t from-bg from-8% via-bg/60 via-55% to-bg/35" />

        <nav className="absolute start-5 top-7 z-10 flex items-center gap-2.5 rounded-full border border-line bg-card/70 px-5 py-2.5 text-sm text-muted backdrop-blur-sm md:start-10 md:text-[15px]">
          <Link to="/" className="hover:text-white"><FaHome /></Link>
          <FaChevronLeft className="text-[11px]" />
          <Link to="/blog" className="hover:text-white">المدونة</Link>
          <FaChevronLeft className="text-[11px]" />
          <Link
            to={`/blog?category=${encodeURIComponent(post.category)}`}
            className="text-primary"
          >
            {post.category}
          </Link>
        </nav>

        <div className="relative flex w-full flex-col items-start gap-4 px-5 pb-6 pt-24 md:px-10 md:pb-10">
          <div className="flex flex-wrap items-center gap-4 text-[15px] text-gray-300">
            <span className="rounded-full bg-primary px-3.5 py-1 text-[13px] font-bold text-white">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-2"><FaCalendarAlt className="text-muted" /> {date}</span>
            <span className="inline-flex items-center gap-2"><FaClock className="text-muted" /> {post.readTime}</span>
          </div>

          <h1 className="max-w-[900px] text-2xl font-bold leading-[1.5] md:text-[44px]">
            {post.title}
          </h1>

          <div className="flex items-center gap-3.5 rounded-[20px] border border-line bg-card/70 px-5 py-3 backdrop-blur-sm">
            <img
              src={import.meta.env.BASE_URL + post.author.avatar}
              alt={post.author.name}
              className="size-[52px] rounded-full border-2 border-primary object-cover"
            />
            <div className="flex flex-col leading-normal">
              <strong>{post.author.name}</strong>
              <small className="text-muted">{post.author.role}</small>
            </div>
          </div>
        </div>
      </section>

      <div className="grid items-start gap-8 lg:grid-cols-[1fr_320px]">
        <article className="min-w-0">
          <blockquote className="mb-8 rounded-[20px] border border-primary/25 bg-primary/7 p-5 text-base italic leading-9 md:px-8 md:py-7 md:text-[19px]">
            "{post.excerpt}"
          </blockquote>

          <div>
            {blocks.map((block, index) =>
              block.startsWith("## ") ? (
                <h2
                  key={index}
                  id={`section-${index}`}
                  className="mb-3.5 mt-10 flex scroll-mt-[100px] items-center gap-3.5 text-[22px] font-bold md:text-[28px]"
                >
                  <FaCamera className={`shrink-0 ${iconBox}`} />
                  {block.slice(3)}
                </h2>
              ) : (
                <p key={index} className="mb-4 text-base leading-9 text-gray-300 md:text-lg md:leading-10">
                  {block}
                </p>
              )
            )}
          </div>

          <div className={`${boxClass} mt-7`}>
            <h3 className={boxTitle}><FaTags className={iconBox} /> الوسوم</h3>
            <div className="flex flex-wrap gap-2.5">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-line bg-[#0f0f0f] px-[18px] py-2 text-[15px] text-muted"
                >
                  <span className="text-primary">#</span>{tag}
                </span>
              ))}
            </div>
          </div>

          <div className={`${boxClass} mt-7 flex flex-wrap items-center justify-between gap-3.5`}>
            <h3 className={`${boxTitle} mb-0`}><FaShareAlt className={iconBox} /> شارك المقال</h3>
            <div className="flex gap-2.5">
              <a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}`} target="_blank" rel="noreferrer" aria-label="X" className={shareBtn}><FaXTwitter /></a>
              <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`} target="_blank" rel="noreferrer" aria-label="LinkedIn" className={shareBtn}><FaLinkedinIn /></a>
              <a href={`https://wa.me/?text=${encodeURIComponent(url)}`} target="_blank" rel="noreferrer" aria-label="WhatsApp" className={shareBtn}><FaWhatsapp /></a>
              <button onClick={() => navigator.clipboard.writeText(url)} aria-label="نسخ الرابط" className={shareBtn}><FaLink /></button>
            </div>
          </div>

          <div className={`${boxClass} mt-7 flex flex-col items-center gap-6 text-center sm:flex-row sm:text-start`}>
            <img
              src={import.meta.env.BASE_URL + post.author.avatar}
              alt={post.author.name}
              className="size-[110px] shrink-0 rounded-[20px] border-[3px] border-primary/40 object-cover"
            />
            <div>
              <small className="font-bold text-primary">كاتب المقال</small>
              <h3 className="mb-0.5 mt-1 text-2xl font-bold">{post.author.name}</h3>
              <p className="mb-2.5 text-muted">{post.author.role}</p>
              <p className="leading-8 text-muted">
                {data.siteInfo.owner.bio}
              </p>
            </div>
          </div>
        </article>

        <aside className="order-first flex flex-col gap-5 lg:sticky lg:top-[100px] lg:order-none">
          <div className={boxClass}>
            <h3 className={boxTitle}><FaListUl className={iconBox} /> محتويات المقال</h3>
            <ul className="space-y-1.5">
              {headings.map((h, i) => (
                <li key={h.id}>
                  <a
                    href={`#${h.id}`}
                    className="flex items-center gap-3 rounded-xl px-2.5 py-2 text-muted transition hover:bg-primary/12 hover:text-white"
                  >
                    <span className="grid size-[30px] shrink-0 place-items-center rounded-lg border border-line bg-[#0f0f0f] text-[13px]">
                      {i + 1}
                    </span>
                    {h.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className={boxClass}>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col items-center gap-1 rounded-[14px] border border-line bg-[#0f0f0f] px-2 py-4 text-center">
                <FaClock className="mb-1 text-[22px] text-primary" />
                <strong className="text-sm leading-normal">{post.readTime}</strong>
                <small className="text-muted">وقت القراءة</small>
              </div>
              <div className="flex flex-col items-center gap-1 rounded-[14px] border border-line bg-[#0f0f0f] px-2 py-4 text-center">
                <FaCalendarAlt className="mb-1 text-[22px] text-primary" />
                <strong className="text-sm leading-normal">{date}</strong>
                <small className="text-muted">تاريخ النشر</small>
              </div>
            </div>
          </div>

          <div className="rounded-[20px] border border-primary/25 bg-primary/7 p-6 text-center">
            <FaEnvelope className="mx-auto mb-3.5 box-content rounded-2xl bg-primary/20 p-[18px] text-[26px] text-primary" />
            <h3 className="mb-1.5 text-xl font-bold">لا تفوّت جديدنا</h3>
            <p className="mb-4 text-muted">اشترك للحصول على أحدث المقالات.</p>
            <Link
              to="/blog"
              className="block rounded-full bg-linear-to-br from-primary to-primary-dark py-3.5 font-bold text-white"
            >
              تصفح المزيد
            </Link>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="mt-[72px]">
          <div className="mb-7 flex items-end justify-between gap-4">
            <div>
              <h2 className="mb-1.5 text-2xl font-bold md:text-3xl">مقالات قد تعجبك</h2>
              <p className="text-muted">استكشف المزيد من المحتوى المميز</p>
            </div>
            <Link to="/blog" className="inline-flex items-center gap-2 font-bold text-primary hover:underline">
              عرض الكل <FaArrowLeft />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <PostCard key={p.id} post={p} view="grid" />
            ))}
          </div>
        </section>
      )}
    </>
  );
}