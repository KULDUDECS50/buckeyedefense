export const JOIN_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLScV9Um1ZtBR_Abr9hLcEtnbkCPhooMoFFGtcrHJ7Y4AGre4ig/viewform";

type Partner = {
  name: string;
  short: string;
  kind: string;
  href?: string;
  /** Optional logo in /public/partners. Without one the tile shows the short name as text. */
  logo?: { src: string; width: number; height: number };
};

export const PARTNERS: Partner[] = [
  {
    name: "Defense Innovation Unit",
    short: "DIU",
    kind: "Government",
    href: "https://www.diu.mil/",
    logo: { src: "/partners/diu.png", width: 474, height: 100 },
  },
  {
    name: "Office of the Under Secretary of War for Research and Engineering",
    short: "OUSW(R&E)",
    kind: "Government",
    href: "https://www.cto.mil/",
    logo: { src: "/partners/ouswre.png", width: 172, height: 173 },
  },
  {
    name: "Ohio National Guard",
    short: "OHNG",
    kind: "Military",
    href: "https://ong.ohio.gov/",
    logo: { src: "/partners/ohng.png", width: 148, height: 164 },
  },
  {
    name: "Parallax Advanced Research",
    short: "Parallax",
    kind: "Research",
    href: "https://parallaxresearch.org/",
    logo: { src: "/partners/parallax.png", width: 1460, height: 771 },
  },
  {
    name: "Griffiss Institute",
    short: "Griffiss",
    kind: "Research",
    href: "https://www.griffissinstitute.org/",
    logo: { src: "/partners/griffiss.png", width: 296, height: 199 },
  },
  {
    name: "Institute for Cybersecurity and Digital Trust",
    short: "ICDT",
    kind: "Ohio State",
    href: "https://icdt.osu.edu/",
    logo: { src: "/partners/icdt.png", width: 370, height: 66 },
  },
  {
    name: "ElectroScience Laboratory",
    short: "ESL",
    kind: "Ohio State",
    href: "https://electroscience.osu.edu/",
    logo: { src: "/partners/esl.png", width: 190, height: 188 },
  },
  {
    name: "ParaWave",
    short: "ParaWave",
    kind: "Industry",
    logo: { src: "/partners/parawave.png", width: 185, height: 36 },
  },
  {
    name: "Johns Hopkins Applied Physics Laboratory",
    short: "JHU APL",
    kind: "Research",
    href: "https://www.jhuapl.edu/",
    logo: { src: "/partners/apl.png", width: 431, height: 407 },
  },
];
