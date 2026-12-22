import { Cpu, Heart, ShieldCheck, Sparkles } from "lucide-react";

const standards = [
  { icon: Sparkles, title: "Calm atmosphere", body: "Warm interiors designed to help you relax and feel at ease." },
  { icon: ShieldCheck, title: "Careful sterility", body: "Hygiene and sterilisation steps followed for every visit." },
  { icon: Heart, title: "Compassionate care", body: "A team that listens, explains and works at your pace." },
  { icon: Cpu, title: "Precise planning", body: "Digital tools that support clear diagnosis and careful planning." }
];

export function SmileHubStandard() {
  return (
    <div className="grid items-center gap-10 text-left lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[color:var(--accent-strong)]">The Smile Hub standard</p>
        <h3 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-[color:var(--ink)] sm:text-4xl">What you can expect at every visit</h3>
        <p className="mt-5 text-base leading-relaxed text-[color:var(--muted)] sm:text-lg">
          Your comfort and safety come first. We explain each step before we begin, so you always know what is happening and why.
        </p>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2">
        {standards.map(({ icon: Icon, title, body }) => (
          <li key={title} className="rounded-[1.5rem] border border-[color:var(--line)] bg-white p-6 shadow-[0_12px_32px_rgba(23,94,146,0.06)]">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#eaf5fc] text-[color:var(--accent-strong)]"><Icon aria-hidden="true" className="h-5 w-5" /></span>
            <h4 className="mt-5 text-lg font-bold text-[color:var(--ink)]">{title}</h4>
            <p className="mt-1.5 text-sm leading-relaxed text-[color:var(--muted)]">{body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
