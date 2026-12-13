import { Link } from "react-router-dom";
import {
  FaNewspaper, FaTags, FaFolderOpen, FaClock,
  FaSun, FaUser, FaMountain, FaSlidersH, FaCamera,
  FaStar, FaArrowLeft,
} from "react-icons/fa";
import data from "../data/blog-posts.json";
import PostCard from "../components/PostCard";
import Newsletter from "../components/Newsletter";

const categoryIcons = {
  "إضاءة": <FaSun />,
  "بورتريه": <FaUser />,
  "مناظر طبيعية": <FaMountain />,
  "تقنيات": <FaSlidersH />,
  "معدات": <FaCamera />,
};

const primaryBtn =
  "inline-block rounded-full bg-linear-to-br from-primary to-primary-dark px-7 py-3.5 font-bold text-white transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/35";
const outlineBtn =
  "inline-block rounded-full border border-line px-7 py-3.5 font-bold transition hover:border-primary hover:text-primary";
const badgeClass =
  "inline-block rounded-full border border-primary/35 bg-primary/12 px-3.5 py-1 text-[13px] font-bold text-primary";

export default function Home() {
  const { siteInfo, posts, categories } = data;

  const featured = posts.filter((p) => p.featured);

  const latest = [...posts]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 3);

  const tagsCount = new Set(posts.flatMap((p) => p.tags || [])).size;
  const minutes = posts.reduce((t, p) => t + (parseInt(p.readTime) || 0), 0);

  const stats = [
    { icon: <FaNewspaper />, number: posts.length, label: "مقالة" },
    { icon: <FaTags />, number: tagsCount, label: "وسم" },
    { icon: <FaFolderOpen />, number: categories.length, label: "تصنيفات" },
    { icon: <FaClock />, number: minutes, label: "دقيقة قراءة" },
  ];

  return (
    <>
      <title>{`${siteInfo.name} | ${siteInfo.tagline}`}</title>

      <section className="mb-16 rounded-[28px] border border-line bg-card bg-[radial-gradient(circle_at_50%_0%,rgba(20,184,166,0.22),transparent_60%)] px-4 pb-10 pt-16 text-center md:mb-[72px] md:pb-14 md:pt-24">
        <span className="mb-6 inline-block rounded-full border border-primary/35 bg-primary/12 px-5 py-2 text-[15px] text-primary">
          مرحباً بك في {siteInfo.name}
        </span>

        <h1 className="mb-4 text-4xl font-bold leading-[1.4] md:text-6xl">
          أهلاً بيك في <span className="text-primary">{siteInfo.owner.name}</span>
        </h1>
        <p className="mx-auto mb-8 max-w-[640px] leading-8 text-muted md:text-lg">
          {siteInfo.description}
        </p>

        <div className="flex flex-wrap justify-center gap-3.5">
          <Link to="/blog" className={primaryBtn}>استكشف المقالات</Link>
          <Link to="/about" className={outlineBtn}>اعرف المزيد</Link>
        </div>

        <div className="mx-auto mt-12 grid max-w-[780px] grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-[20px] border border-line bg-bg/60 px-3 py-5">
              <span className="mb-1 flex justify-center text-2xl text-primary">{s.icon}</span>
              <strong className="block text-3xl font-bold text-primary">{s.number}</strong>
              <span className="text-muted">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-[72px]">
        <div className="mb-7">
          <h2 className="mb-1.5 text-2xl font-bold md:text-3xl">مقالات مميزة</h2>
          <p className="text-muted">أفضل ما اخترناه لك</p>
        </div>

        <div className="flex flex-col gap-6">
          {featured.map((post) => (
            <Link
              key={post.id}
              to={`/blog/${post.slug}`}
              className="group relative grid overflow-hidden rounded-[28px] border border-line bg-card transition hover:border-primary/50 md:grid-cols-2"
            >
              <div className="flex flex-col justify-center gap-4 p-6 md:p-9">
                <div className="flex flex-wrap items-center gap-3.5 text-sm text-muted">
                  <span className={badgeClass}>{post.category}</span>
                  <span>{post.readTime}</span>
                </div>

                <h3 className="text-xl leading-normal transition group-hover:text-primary md:text-[28px]">
                  {post.title}
                </h3>
                <p className="leading-8 text-muted">{post.excerpt}</p>

                <div className="flex items-center gap-3">
                  <img
                    src={post.author.avatar}
                    alt={post.author.name}
                    className="size-11 rounded-full border-2 border-primary object-cover"
                  />
                  <div className="flex flex-col">
                    <strong>{post.author.name}</strong>
                    <small className="text-muted">
                      {new Date(post.date).toLocaleDateString("ar-EG", { dateStyle: "long" })}
                    </small>
                  </div>
                </div>

                <span className="inline-flex items-center gap-2 font-bold text-primary">
                  اقرأ المقال <FaArrowLeft />
                </span>
              </div>

              <img
                src={post.image}
                alt={post.title}
                className="order-first h-56 w-full object-cover md:order-none md:h-full md:min-h-80"
              />

              <span className="absolute end-5 top-5 flex items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 font-bold">
                <FaStar /> مميز
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mb-[72px]">
        <div className="mb-7">
          <h2 className="mb-1.5 text-2xl font-bold md:text-3xl">استكشف حسب الموضوع</h2>
          <p className="text-muted">اعثر على محتوى مصمم حسب اهتماماتك</p>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-5">
          {categories.map((c) => {
            const count = posts.filter((p) => p.category === c.name).length;
            return (
              <Link
                key={c.name}
                to={`/blog?category=${encodeURIComponent(c.name)}`}
                className="group flex flex-col gap-2.5 rounded-[20px] border border-line bg-card p-7 transition hover:-translate-y-1 hover:border-transparent hover:bg-linear-to-br hover:from-primary hover:to-teal-300"
              >
                <span className="grid size-[52px] place-items-center rounded-[14px] bg-primary/12 text-[22px] text-primary transition group-hover:bg-white/25 group-hover:text-white">
                  {categoryIcons[c.name]}
                </span>
                <h3 className="mt-1.5 text-[22px] font-bold">{c.name}</h3>
                <small className="text-muted group-hover:text-white">{count} مقالة</small>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mb-[72px]">
        <div className="mb-7 flex items-end justify-between gap-4">
          <div>
            <h2 className="mb-1.5 text-2xl font-bold md:text-3xl">أحدث التدوينات</h2>
            <p className="text-muted">آخر ما نُشر في المدونة</p>
          </div>
          <Link to="/blog" className="inline-flex items-center gap-2 font-bold text-primary hover:underline">
            عرض الكل <FaArrowLeft />
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {latest.map((post) => (
            <PostCard key={post.id} post={post} view="grid" />
          ))}
        </div>
      </section>

      <Newsletter />
    </>
  );
}