import { Link } from "react-router-dom";

export default function Newsletter() {
  return (
    <section className="mx-auto mt-20 max-w-[900px] rounded-[32px] border border-line bg-card px-6 py-14 text-center">
      <h2 className="mb-3 text-2xl font-bold sm:text-4xl">
        اشترك في <span className="text-primary">نشرتي البريدية</span>
      </h2>
      <p className="mb-7 text-muted">
        وصلك كل مقال جديد مباشرة على بريدك الإلكتروني
      </p>

      <div className="mx-auto flex max-w-[600px] flex-col gap-2.5 sm:flex-row">
        <input
          type="text"
          placeholder="أدخل بريدك الإلكتروني"
          className="min-w-0 flex-1 rounded-2xl border border-line bg-bg px-4 py-3.5 text-white outline-none placeholder:text-muted focus:border-primary"
        />
        <Link
          to="/"
          onClick={() => window.scrollTo(0, 0)}
          className="rounded-2xl bg-linear-to-br from-primary to-primary-dark px-7 py-3.5 text-center font-bold text-white"
        >
          اشترك الآن
        </Link>
      </div>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5 text-sm text-muted">
        <span>بدون إزعاج</span>
        <span>·</span>
        <span>إلغاء الاشتراك في أي وقت</span>
      </div>
    </section>
  );
}