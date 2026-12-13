import { Link } from "react-router-dom";
import { FaClock } from "react-icons/fa";

export default function PostCard({ post, view }) {
  const isList = view === "list";

  return (
    <Link
      to={`/blog/${post.slug}`}
      className={`group flex flex-col overflow-hidden rounded-[20px] border border-line bg-card transition hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl hover:shadow-black/50 ${
        isList ? "md:flex-row" : ""
      }`}
    >
      <div className={`relative overflow-hidden ${isList ? "md:w-80 md:shrink-0" : ""}`}>
        <img
          src={post.image}
          alt={post.title}
          className={`h-56 w-full object-cover transition duration-500 group-hover:scale-105 ${
            isList ? "md:h-full" : ""
          }`}
        />
        <span className="absolute start-3.5 top-3.5 rounded-full bg-primary px-3.5 py-1 text-[13px] font-bold text-white">
          {post.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="mb-2.5 text-xl font-bold leading-relaxed transition group-hover:text-primary">
          {post.title}
        </h3>
        <p className={`mb-4 line-clamp-2 leading-7 text-muted ${isList ? "md:line-clamp-3" : ""}`}>
          {post.excerpt}
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4 text-sm text-muted">
          <div className="flex items-center gap-2.5">
            <img
              src={post.author.avatar}
              alt={post.author.name}
              className="size-[34px] rounded-full border-2 border-primary object-cover"
            />
            <span>{post.author.name}</span>
          </div>
          <span className="flex items-center gap-1.5">
            <FaClock className="text-primary" /> {post.readTime}
          </span>
        </div>
      </div>
    </Link>
  );
}