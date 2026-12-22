import { siteSettings } from "@/data/site";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "සිංහල · தமிழ்",
  description: "Smile Hub dental clinic in Kandy: address, opening hours, treatments and emergency advice in Sinhala and Tamil.",
  path: "/languages"
});

const sections = [
  {
    lang: "si", name: "සිංහල", title: "ස්මයිල් හබ් දන්ත සායනය, මහනුවර",
    rows: [
      ["ලිපිනය", "අංක 951, පළමු මහල, ආර්ට් ලංකා ගොඩනැගිල්ල, පේරාදෙණිය පාර, මහනුවර (ඩැම්රෝ ප්‍රදර්ශනාගාරය ඉදිරිපිට)"],
      ["විවෘත වේලාවන්", "අඟහරුවාදා සිට සිකුරාදා: ප.ව. 5.00 - 7.00 · සෙනසුරාදා: ප.ව. 3.00 - 7.00 · ඉරිදා: පෙ.ව. 9.00 - ප.ව. 2.00 · සඳුදා වසා ඇත"],
      ["ප්‍රතිකාර", "දත් පරීක්ෂාව සහ පිරිසිදු කිරීම, ළමා දන්ත සත්කාර, පිරවුම්, මුල් නාළ ප්‍රතිකාර, දත් බද්ධ කිරීම, දත් සුදු කිරීම, දත් කෙළින් කිරීම"],
      ["වෙන්කරවා ගැනීම", "WhatsApp පණිවිඩයක් යවන්න හෝ අමතන්න."],
      ["හදිසි අවස්ථා", "හුස්ම ගැනීමට හෝ ගිලීමට අපහසු නම්, ලේ ගැලීම නතර නොවේ නම්, වහාම ළඟම රෝහලට යන්න හෝ 1990 අමතන්න."]
    ]
  },
  {
    lang: "ta", name: "தமிழ்", title: "ஸ்மைல் ஹப் பல் மருத்துவ நிலையம், கண்டி",
    rows: [
      ["முகவரி", "951, முதலாம் மாடி, ஆர்ட் லங்கா கட்டிடம், பேராதனை வீதி, கண்டி (டாம்ரோ காட்சியகத்திற்கு எதிரில்)"],
      ["திறந்திருக்கும் நேரம்", "செவ்வாய் முதல் வெள்ளி: மாலை 5.00 - 7.00 · சனி: பிற்பகல் 3.00 - மாலை 7.00 · ஞாயிறு: காலை 9.00 - பிற்பகல் 2.00 · திங்கள் மூடப்பட்டிருக்கும்"],
      ["சிகிச்சைகள்", "பல் பரிசோதனை மற்றும் சுத்தம் செய்தல், சிறுவர் பல் பராமரிப்பு, பல் நிரப்புதல், வேர் சிகிச்சை, பல் உள்வைப்பு, பல் வெண்மையாக்குதல், பல் சீரமைப்பு"],
      ["முன்பதிவு", "WhatsApp செய்தி அனுப்புங்கள் அல்லது அழையுங்கள்."],
      ["அவசர நிலை", "சுவாசிக்க அல்லது விழுங்க சிரமம் இருந்தால், இரத்தப்போக்கு நிற்காவிட்டால், உடனே அருகிலுள்ள மருத்துவமனைக்குச் செல்லுங்கள் அல்லது 1990 ஐ அழையுங்கள்."]
    ]
  }
];

export default function LanguagesPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-8 px-5 py-12 sm:px-8 sm:py-20">
      <h1 className="font-display text-3xl font-bold sm:text-5xl">සිංහල · தமிழ்</h1>
      {sections.map((s) => (
        <section key={s.lang} lang={s.lang} className="surface-card space-y-4">
          <h2 className="text-2xl font-bold">{s.title}</h2>
          <dl className="space-y-3 leading-relaxed">
            {s.rows.map(([k, v]) => (<div key={k}><dt className="font-bold">{k}</dt><dd>{v}</dd></div>))}
          </dl>
          <p className="font-bold">
            <a className="underline" href={`https://wa.me/${siteSettings.whatsappNumber.replace(/\D/g, "")}`}>WhatsApp {siteSettings.phonePrimary}</a>
          </p>
        </section>
      ))}
    </div>
  );
}
