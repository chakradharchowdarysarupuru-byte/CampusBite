type Props = {
  title: string;
  subtitle: string;
};

function PageHeader({ title, subtitle }: Props) {
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-emerald-600 via-teal-500 to-cyan-500 p-8 text-white shadow-2xl">

      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10"></div>

      <div className="absolute -bottom-12 right-20 h-32 w-32 rounded-full bg-white/10"></div>

      <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-100">
        CampusBite Admin Panel
      </p>

      <h1 className="mt-3 text-5xl font-black">
        {title}
      </h1>

      <p className="mt-3 max-w-2xl text-lg text-emerald-50">
        {subtitle}
      </p>

      <div className="mt-8 inline-flex rounded-full bg-white/15 px-5 py-2 backdrop-blur">
        📅 {today}
      </div>

    </div>
  );
}

export default PageHeader;