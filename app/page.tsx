import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <section className="py-20 flex flex-col items-center justify-center text-center">
      <div className="relative w-32 h-32 mb-6 rounded-full overflow-hidden border-2 border-[#226ECA] shadow-xl shadow-[#226ECA]/10">
        <Image
          src="/kari.png" 
          alt="Profilkép rólam"
          fill 
          className="object-cover"
          priority
        />
      </div>
      <h1 className="text-4xl md:text-6xl text-slate-800 font-extrabold tracking-tight mb-6">
        Hello, i'm{" "}
        <span className="text-[#226ECA]">Karina</span>.
      </h1>
      <p className="text-lg md:text-md text-slate-800 max-w-xl mb-8 leading-relaxed">
        My name is Karina Ottó-Balázs, from Budapest. I graduated at Budapest
        Metropolitan University’s Graphic Design MA. I mostly do brandings,
        packaging designs, and brochures. In my final semester, I took part in
        an external course where I was introduced to the basics of motion design
        and 3D modeling - which fields I would like to explore further  and
        develop in the future. Currently, I work as a self-employed freelance
        designer, combining creative design work with project management.
      </p>
      <div className="flex gap-4">
        <Link
          href="/munkaim"
          className="bg-[#226ECA] hover:bg-slate-700 text-white px-6 py-3 rounded-lg font-medium transition"
        >
          Works
        </Link>
        <Link
          href="/kapcsolat"
          className="border border-slate-700 hover:border-[#226ECA] text-slate-700 px-6 py-3 rounded-lg font-medium transition"
        >
          Contact
        </Link>
      </div>
    </section>
  );
}
