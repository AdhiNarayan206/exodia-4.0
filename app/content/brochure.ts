export interface BrochurePage {
  readonly id: string;
  readonly pageNumber: string;
  readonly title: string;
  readonly summary: string;
  readonly alt: string;
  readonly thumbnail: string;
  readonly src: string;
  readonly width: number;
  readonly height: number;
}

export const brochureDocument = {
  href: "/brochure/exodia-4.0-student-brochure.pdf",
  filename: "Exodia_4.0_Student_Brochure.pdf",
  sizeLabel: "1.9 MB PDF",
} as const;

export const brochurePages: readonly BrochurePage[] = [
  {
    id: "cover",
    pageNumber: "00",
    title: "Cover",
    summary: "Exodia 4.0 — 6th & 7th February 2027 at CEC",
    alt: "Exodia 4.0 Student Brochure cover featuring the Exodia emblem, partner logos, and 6th and 7th February 2027 dates at College of Engineering Chengannur.",
    thumbnail: "/images/brochure/page-01-thumb.webp",
    src: "/images/brochure/page-01.webp",
    width: 1369,
    height: 1937,
  },
  {
    id: "about-and-organisers",
    pageNumber: "01",
    title: "About Us & Organisers",
    summary: "College of Engineering Chengannur, IEDC, FOCES & MuLearn",
    alt: "Page 01: About College of Engineering Chengannur and the organising student forums IEDC Bootcamp CEC, FOCES CEC, and MuLearn CHN.",
    thumbnail: "/images/brochure/page-02-thumb.webp",
    src: "/images/brochure/page-02.webp",
    width: 1369,
    height: 1937,
  },
  {
    id: "what-is-exodia",
    pageNumber: "02",
    title: "What is Exodia",
    summary: "Where creativity meets technology and curiosity becomes craft",
    alt: "Page 02: Overview of Exodia as a two-day technical gala built around practical workshops, collaboration, and innovation.",
    thumbnail: "/images/brochure/page-03-thumb.webp",
    src: "/images/brochure/page-03.webp",
    width: 1369,
    height: 1937,
  },
  {
    id: "scope-of-exodia",
    pageNumber: "03",
    title: "Scope of Exodia",
    summary: "180 students, 3 stacks, and 2 days of hands-on learning",
    alt: "Page 03: Key event figures — 180 students, 3 stacks, 2 days — and the core goals of exploring technologies and inspiring future ideas.",
    thumbnail: "/images/brochure/page-04-thumb.webp",
    src: "/images/brochure/page-04.webp",
    width: 1369,
    height: 1937,
  },
  {
    id: "about-stacks",
    pageNumber: "04",
    title: "About Stacks",
    summary: "Agentic AI, Embedded Systems & Game Development tracks",
    alt: "Page 04: Detailed descriptions of the three technical stacks — Agentic AI, Embedded Systems, and Game Development.",
    thumbnail: "/images/brochure/page-05-thumb.webp",
    src: "/images/brochure/page-05.webp",
    width: 1369,
    height: 1937,
  },
  {
    id: "three-year-journey",
    pageNumber: "05",
    title: "A Journey of Three Years",
    summary: "Milestones across Exodia 1.0, 2.0, and 3.0",
    alt: "Page 05: Visual retrospective of Exodia's three-year journey across previous editions at CEC.",
    thumbnail: "/images/brochure/page-06-thumb.webp",
    src: "/images/brochure/page-06.webp",
    width: 1369,
    height: 1937,
  },
  {
    id: "what-to-expect",
    pageNumber: "06",
    title: "What to Expect",
    summary: "Workshops, mentorship, prototyping, and networking",
    alt: "Page 06: What participants can expect at Exodia 4.0, including guided workshops, peer collaboration, and hands-on building.",
    thumbnail: "/images/brochure/page-07-thumb.webp",
    src: "/images/brochure/page-07.webp",
    width: 1369,
    height: 1937,
  },
  {
    id: "highlights-sessions",
    pageNumber: "07",
    title: "Stack & Talk Sessions",
    summary: "Inside the labs, speaker sessions, and collaborative tables",
    alt: "Page 07: Highlights showing stack sessions, talks, and interactive discussions from previous Exodia editions.",
    thumbnail: "/images/brochure/page-08-thumb.webp",
    src: "/images/brochure/page-08.webp",
    width: 1369,
    height: 1937,
  },
  {
    id: "highlights-social",
    pageNumber: "08",
    title: "DJ & Treasure Hunt",
    summary: "Campus activities, evening music, and community moments",
    alt: "Page 08: Highlights of the Exodia DJ night, treasure hunt, and social activities.",
    thumbnail: "/images/brochure/page-09-thumb.webp",
    src: "/images/brochure/page-09.webp",
    width: 1369,
    height: 1937,
  },
  {
    id: "contact-details",
    pageNumber: "09",
    title: "Contact Details",
    summary: "Student coordinators, emails, and phone contacts",
    alt: "Page 09: Contact directory listing Exodia 4.0 student coordinators with email addresses and phone numbers.",
    thumbnail: "/images/brochure/page-10-thumb.webp",
    src: "/images/brochure/page-10.webp",
    width: 1369,
    height: 1937,
  },
] as const;
