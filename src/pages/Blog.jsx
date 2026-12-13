import { useSearchParams } from "react-router-dom";
import { FaSearch, FaThLarge, FaList } from "react-icons/fa";
import data from "../data/blog-posts.json";
import PostCard from "../components/PostCard";
import Pagination from "../components/Pagination";

const PER_PAGE = 6;
const pill = (active) =>
  `inline-flex cursor-pointer items-center gap-2 rounded-full border px-[18px] py-2 transition ${
    active
      ? "border-primary bg-primary text-white"
      : "border-line bg-card text-muted hover:border-primary hover:text-white"
  }`;

export default function Blog() {
  const [params, setParams] = useSearchParams();

  const search = params.get("search") || "";
  const category = params.get("category") || "الكل";
  const view = params.get("view") || "grid";
  const page = Number(params.get("page")) || 1;

  const categories = ["الكل", ...data.categories.map((c) => c.name)];

  const filtered = data.posts.filter((post) => {
    const matchCategory = category === "الكل" || post.category === category;
    const matchSearch = (post.title + post.excerpt)
      .toLowerCase()
      .includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const currentPage = Math.min(Math.max(page, 1), totalPages);
  const visiblePosts = filtered.slice(
    (currentPage - 1) * PER_PAGE,
    currentPage * PER_PAGE
  );

  function updateParams(key, value) {
    const next = new URLSearchParams(params);
    if (value && value !== "الكل") {
      next.set(key, value);
    } else {
      next.delete(key);
    }
    if (key !== "page" && key !== "view") {
      next.delete("page");
    }
    setParams(next);
  }

  function countOf(name) {
    return name === "الكل"
      ? data.posts.length
      : data.posts.filter((p) => p.category === name).length;
  }

  return (
    <>
      <title>{`المدونة | ${data.siteInfo.name}`}</title>

      <section className="px-4 pb-8 pt-10 text-center">
        <span className="mb-5 inline-block rounded-full border border-primary/35 bg-primary/12 px-5 py-2 text-[15px] text-primary">
          المدونة
        </span>
        <h1 className="mb-3 text-3xl font-bold leading-[1.4] md:text-5xl">
          تصفح <span className="text-primary">مقالاتنا</span>
        </h1>
        <p className="mx-auto max-w-[560px] text-muted">
          كل مقالاتي في مكان واحد، ابحث أو صفّي حسب التصنيف.
        </p>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="relative min-w-60 max-w-[480px] flex-1">
          <FaSearch className="pointer-events-none absolute start-[18px] top-1/2 -translate-y-1/2 text-muted" />
          <input
            type="text"
            placeholder="ابحث عن تدوينة..."
            value={search}
            onChange={(e) => updateParams("search", e.target.value)}
            className="w-full rounded-full border border-line bg-card py-3 pe-4 ps-11 text-white outline-none placeholder:text-muted focus:border-primary"
          />
        </div>

        <div className="flex gap-2">
          <button className={pill(view === "grid")} onClick={() => updateParams("view", "grid")}>
            <FaThLarge /> شبكة
          </button>
          <button className={pill(view === "list")} onClick={() => updateParams("view", "list")}>
            <FaList /> قائمة
          </button>
        </div>
      </div>

      <div className="my-5 flex flex-wrap gap-2.5">
        {categories.map((name) => (
          <button
            key={name}
            className={pill(name === category)}
            onClick={() => updateParams("category", name)}
          >
            {name} <span className="ms-1.5 text-xs opacity-70">{countOf(name)}</span>
          </button>
        ))}
      </div>

      <p className="mb-6 mt-2 text-muted">
        عرض {visiblePosts.length} من {filtered.length} مقالة
      </p>

      {filtered.length === 0 ? (
        <p className="py-16 text-center text-muted">لا توجد نتائج</p>
      ) : (
        <>
          <div
            className={
              view === "grid"
                ? "grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                : "flex flex-col gap-6"
            }
          >
            {visiblePosts.map((post) => (
              <PostCard key={post.id} post={post} view={view} />
            ))}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(n) => updateParams("page", String(n))}
          />
        </>
      )}
    </>
  );
}