import { GUIDES } from "@/data/patient-info";
import { faqItems, treatments } from "@/data/site";

export type SearchEntry = { title: string; href: string; text: string; kind: string };

const pages: SearchEntry[] = [
  ["Book an appointment", "/book", "choose a day time slot visit whatsapp"], ["Dental emergency", "/emergency", "urgent pain toothache swelling bleeding knocked out broken tooth hospital"],
  ["Find the right treatment", "/find-treatment", "quiz not sure help me choose"], ["Online smile assessment", "/online-consultation", "photos video remote abroad consultation"],
  ["New patient form", "/new-patient", "medical history first visit print pdf"], ["Fees and price estimate", "/pricing", "cost prices how much calculator"],
  ["Our dentists", "/team", "doctors team qualifications"], ["Contact, map and opening hours", "/contact", "address location phone parking directions"],
  ["Existing patients", "/patients", "change cancel appointment records x-ray"], ["Packages and payment", "/packages", "card cash instalments pay"],
  ["Travel and visa help", "/visit", "airport hotel abroad tourist"], ["Ask the assistant", "/ask", "chat languages"], ["Sinhala and Tamil", "/languages", "සිංහල தமிழ்"],
  ["Refund policy", "/refund-policy", "cancel deposit money back"], ["Privacy policy", "/privacy", "data personal information"]
].map(([title, href, text]) => ({ title, href, text, kind: "Page" }));

export const searchIndex: SearchEntry[] = [
  ...pages,
  ...treatments.map((t) => ({ title: t.title, href: t.slug.startsWith("/") ? t.slug : `/treatments/${t.slug}`, text: t.summary, kind: "Treatment" })),
  ...GUIDES.map((g) => ({ title: g.title, href: `/care-guides#${g.id}`, text: ["aftercare recovery", ...g.before, ...g.after, ...g.callIf].join(" "), kind: "Care guide" })),
  ...faqItems.map((f) => ({ title: f.question, href: "/faq", text: f.answer, kind: "Question" }))
];
