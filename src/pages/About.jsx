import { Link } from "react-router-dom";
import {
  FaBookOpen, FaNewspaper,
  FaBullseye, FaBolt, FaHandshake, FaSyncAlt,
  FaLinkedinIn, FaGithub, FaEnvelope,
} from "react-icons/fa";
import data from "../data/blog-posts.json";

const values = [
  { icon: <FaBullseye />, title: "الجودة أولاً", text: "محتوى مدروس ومكتوب بخبرة" },
  { icon: <FaBolt />, title: "تركيز عملي", text: "أمثلة واقعية يمكنك تطبيقها اليوم" },
  { icon: <FaHandshake />, title: "المجتمع", text: "تعلم مع آلاف المصورين" },
  { icon: <FaSyncAlt />, title: "دائماً محدث", text: "أحدث الاتجاهات وأفضل الممارسات" },
];

const badgeClass =
  "mb-5 inline-block rounded-full border border-primary/35 bg-primary/12 px-5 py-2 text-[15px] text-primary";
const socialClass =
  "grid h-11 w-12 place-items-center rounded-xl border border-line bg-bg text-lg text-muted transition hover:border-primary hover:bg-primary hover:text-white";

export default function About() {
  const { siteInfo, posts, categories } = data;
  const { owner } = siteInfo;
  const stats = [
    { icon: <FaNewspaper />, number: posts.length, label: "مقالة منشورة" },
    { icon: <FaBookOpen />, number: categories.length, label: "تصنيف" },
  ];

  return (
    <>
      <title>{`عني | ${siteInfo.name}`}</title>

      <section className="mb-16 rounded-[28px] border border-line bg-card bg-[radial-gradient(circle_at_50%_0%,rgba(20,184,166,0.22),transparent_60%)] px-4 pb-10 pt-16 text-center md:mb-[72px] md:pb-14 md:pt-24">
        <span className={badgeClass}>عني</span>
        <h1 className="mb-4 text-4xl font-bold leading-[1.4] md:text-6xl">
          أنا {owner.name}، <span className="text-primary">وده مكاني للكتابة</span>
        </h1>
        <p className="mx-auto max-w-[640px] leading-8 text-muted md:text-lg">
          {owner.bio}
        </p>

        <div className="mx-auto mt-12 grid max-w-[420px] grid-cols-2 gap-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-[20px] border border-line bg-bg/60 px-3 py-5">
              <span className="mb-1 flex justify-center text-2xl text-primary">{s.icon}</span>
              <strong className="block text-3xl font-bold text-primary">{s.number}</strong>
              <span className="text-muted">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-20">
        <div className="mb-10 text-center">
          <h2 className="mb-2.5 inline-flex items-center gap-4 text-3xl font-bold before:h-8 before:w-1.5 before:rounded before:bg-primary after:h-8 after:w-1.5 after:rounded after:bg-primary md:text-4xl">
            قيمنا
          </h2>
          <p className="text-lg text-muted">المبادئ التي توجه كل ما نقوم بإنشائه</p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <div
              key={v.title}
              className="rounded-[20px] border border-line bg-card px-5 py-8 text-center transition hover:-translate-y-1 hover:border-primary/50"
            >
              <span className="mb-4 flex justify-center text-[44px] text-primary">{v.icon}</span>
              <h3 className="mb-2 text-[22px] font-bold">{v.title}</h3>
              <p className="text-muted">{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-20">
        <div className="mx-auto max-w-[420px] rounded-[20px] border border-line bg-card px-5 pb-7 pt-9 text-center">
          <img src={import.meta.env.BASE_URL + owner.avatar} alt={owner.name} className="mx-auto mb-5 size-[140px] rounded-full border-4 border-primary object-cover" />
          <h3 className="mb-1 text-[22px] font-bold">{owner.name}</h3>
          <p className="mb-2 text-primary">{owner.role}</p>
          <p className="mb-5 text-muted" dir="ltr">{siteInfo.phone}</p>
          <div className="flex justify-center gap-2.5">
            <a href={siteInfo.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className={socialClass}><FaLinkedinIn /></a>
            <a href={siteInfo.social.github} target="_blank" rel="noreferrer" aria-label="GitHub" className={socialClass}><FaGithub /></a>
            <a href={`mailto:${siteInfo.email}`} aria-label="Email" className={socialClass}><FaEnvelope /></a>
          </div>
        </div>
      </section>

      <section className="rounded-[28px] bg-linear-to-br from-[#0d9488] via-[#14b8a6] to-[#38bdf8] px-6 py-16 text-center md:py-20">
        <h2 className="mb-4 text-3xl font-bold md:text-4xl">عندك سؤال؟ كلمني!</h2>
        <p className="mx-auto mb-8 max-w-[640px] text-lg leading-9">
          نحب أن نسمع منك. سواء كان لديك سؤال حول محتوانا، أو تريد المساهمة،
          أو تريد فقط إلقاء التحية، لا تتردد في التواصل.
        </p>
        <div className="flex flex-wrap justify-center gap-3.5">
          <a
            href={`mailto:${siteInfo.email}`}
            className="inline-flex items-center gap-2.5 rounded-[18px] bg-bg px-[30px] py-4 font-bold transition hover:bg-card"
          >
            <FaEnvelope /> تواصل معايا
          </a>
          <Link
            to="/blog"
            className="inline-flex items-center rounded-[18px] border border-white/60 px-[30px] py-4 font-bold transition hover:bg-white/15"
          >
            تصفح المقالات
          </Link>
        </div>
      </section>
    </>
  );
}