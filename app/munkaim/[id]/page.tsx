"use client";

import { PROJEKTEK } from "@/projektek";
import Link from "next/link";
import { notFound } from "next/navigation";
import Spline from "@splinetool/react-spline";
import { use } from "react";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function ProjektReszletek({ params }: PageProps) {
  const { id } = use(params);
  const projekt = PROJEKTEK.find((p) => p.id === id);

  if (!projekt) {
    notFound();
  }

  return (
    <section className="py-12">
      <Link
        href="/munkaim"
        className="text-slate-800 hover:underline mb-6 inline-block text-sm"
      >
        ← back
      </Link>

      <h1 className="text-4xl font-extrabold mb-4 text-white">{projekt.cim}</h1>

      <div className="flex flex-wrap gap-2 mb-6">
        {projekt.tech.map((t, idx) => (
          <span
            key={idx}
            className="bg-border-[#226ECA] text-slate-800 px-3 py-1 rounded-full text-xs font-medium border border-[#226ECA]"
          >
            {t}
          </span>
        ))}
      </div>

   
      <div className="w-full h-[500px] bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden mb-8 shadow-2xl relative">
        {projekt.splineUrl ? (
          <Spline scene={projekt.splineUrl} />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-slate-500">
            [Képek helye]
          </div>
        )}
      </div>

      <div className="max-w-2xl">
        <h2 className="text-xl font-semibold mb-3 text-slate-200">
          A projektről
        </h2>
        <p className="text-slate-400 leading-relaxed text-lg">
          {projekt.hosszuLeiras}
        </p>
      </div>
    </section>
  );
}
