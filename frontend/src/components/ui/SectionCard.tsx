import type { ReactNode } from "react";

type Props = {
  title: string;
  children: ReactNode;
};

function SectionCard({ title, children }: Props) {
  return (
    <div className="rounded-[30px] border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
      <h2 className="mb-6 border-b border-slate-100 pb-4 text-2xl font-black text-slate-800">
        {title}
      </h2>

      {children}
    </div>
  );
}

export default SectionCard;