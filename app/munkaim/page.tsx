import Link from "next/link";
import { PROJEKTEK } from "@/projektek";

export default function Munkaim() {
  return (
    <section className="py-12">
      <h1 className="text-3xl font-bold border-b border-slate-800 pb-4 mb-8">
        Munkáim
      </h1>

      <div className="grid md:grid-cols-2 gap-6">
        {PROJEKTEK.map((projekt) => (
          <Link
            href={`/munkaim/${projekt.id}`}
            key={projekt.id}
            className={`block border ${projekt.szin} p-6 rounded-xl bg-slate-950/40 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer`}
          >
            <h2 className="text-xl font-semibold mb-2 text-white">
              {projekt.cim}
            </h2>
            <p className="text-slate-800 mb-4 text-sm">{projekt.leiras}</p>
            <div className="flex flex-wrap gap-2">
              {projekt.tech.map((t, idx) => (
                <span
                  key={idx}
                  className="bg-slate-900 text-slate-300 px-3 py-1 rounded-full text-xs font-medium border border-[#226ECA]0"
                >
                  {t}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
