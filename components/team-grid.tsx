import { CheckCircle2, MessageCircle } from "lucide-react";
import { ActionLink } from "@/components/action-link";
import { CLINICAL_TEAM, type TeamMember } from "@/data/team";
import { siteSettings } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/utils";

export function TeamGrid() {
  return (
    <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 lg:grid-cols-3">
      {CLINICAL_TEAM.map((member) => <DoctorCard key={member.id} member={member} />)}
    </div>
  );
}

function DoctorCard({ member }: { member: TeamMember }) {
  const isPlaceholder = member.image.endsWith(".svg");

  return (
    <article className="flex flex-col overflow-hidden rounded-[2rem] border border-[color:var(--line)] bg-white shadow-[0_18px_45px_rgba(23,94,146,0.08)]">
      <div className="relative aspect-[4/3.6] bg-gradient-to-b from-[#e3f2fb] to-[#c9e4f4]">
        <img
          src={member.image}
          alt={isPlaceholder ? "" : `Portrait of ${member.name}`}
          loading="lazy"
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover ${isPlaceholder ? "object-center" : "object-[center_12%] mix-blend-multiply"}`}
        />
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="text-xs font-bold uppercase tracking-[0.1em] text-[color:var(--accent-strong)]">{member.role}</p>
        <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[color:var(--ink)]">{member.name}</h3>
        <p className="mt-1 text-sm font-semibold text-[color:var(--muted)]">
          {member.title}
          {member.slmcRegNo ? ` · SLMC ${member.slmcRegNo}` : ""}
        </p>
        {member.bio ? <p className="mt-4 text-sm leading-relaxed text-[color:var(--muted)]">{member.bio}</p> : null}

        <ul className="mt-5 space-y-2 border-t border-[color:var(--line)] pt-5">
          {member.credentials.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-[color:var(--ink)]">
              <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[color:var(--accent-strong)]" />
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap gap-2">
          {member.specialties.slice(0, 3).map((item) => (
            <span key={item} className="rounded-full bg-[#eaf5fc] px-3 py-1 text-xs font-semibold text-[color:var(--accent-deep)]">{item}</span>
          ))}
        </div>

        <div className="mt-auto pt-6">
          <ActionLink
            href={buildWhatsAppUrl(siteSettings.whatsappNumber, `Hello Smile Hub, I would like to book a consultation with ${member.name}.`)}
            external
            eventName="team_book_click"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[color:var(--accent-strong)] px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[color:var(--ink)]"
          >
            <MessageCircle aria-hidden="true" className="h-4 w-4" />
            Book on WhatsApp<span className="sr-only"> with {member.name}</span>
          </ActionLink>
        </div>
      </div>
    </article>
  );
}
