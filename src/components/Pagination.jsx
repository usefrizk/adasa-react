const base = "cursor-pointer rounded-full border px-4 py-2 transition";

export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="my-10 flex flex-wrap justify-center gap-2">
      <button
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        className={`${base} border-line bg-card text-muted enabled:hover:border-primary enabled:hover:text-white disabled:cursor-not-allowed disabled:opacity-40`}
      >
        السابق
      </button>

      {pages.map((n) => (
        <button
          key={n}
          onClick={() => onPageChange(n)}
          className={`${base} ${
            n === currentPage
              ? "border-primary bg-primary text-white"
              : "border-line bg-card text-muted hover:border-primary hover:text-white"
          }`}
        >
          {n}
        </button>
      ))}

      <button
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className={`${base} border-line bg-card text-muted enabled:hover:border-primary enabled:hover:text-white disabled:cursor-not-allowed disabled:opacity-40`}
      >
        التالي
      </button>
    </div>
  );
}