export interface Projekt {
  id: string;
  cim: string;
  leiras: string;
  hosszuLeiras: string;
  tech: string[];
  szin: string;
  splineUrl?: string;
  kepek?: string[];
}

export const PROJEKTEK: Projekt[] = [
  {
    id: "haziko",
    cim: "Házikó",
    leiras: "Lorem ipsum dolor.",
    hosszuLeiras: "Lorem ipsum dolor.",
    tech: ["Spline", "Maya", "SubstancePainter"],
    szin: "border-[#226ECA]", 
    splineUrl: "https://prod.spline.design/RMmwzGEf2JMlLF-k/scene.splinecode" 
  },
  {
    id: "works",
    cim: "Works",
    leiras: "Lorem ipsum.",
    hosszuLeiras: "Lorem ipsum dolor.",
    tech: ["Spline", "Maya", "Substance Painter"],
    szin: "border-[#226ECA]", 
    splineUrl: "https://prod.spline.design/yGs3c1SflrX4N9be/scene.splinecode"
  }
];