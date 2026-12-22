// Patient-facing content used by the info pages AND the chat assistant.
// General dental guidance: a Smile Hub dentist should review it before launch.
import { siteSettings } from "./site";

export type Guide = { id: string; title: string; before: string[]; after: string[]; callIf: string[] };

export const GUIDES: Guide[] = [
  {
    id: "cleaning", title: "Check-up and cleaning",
    before: ["Brush and floss as usual.", "Bring a list of your medicines and allergies.", "Bring earlier X-rays or reports if you have them."],
    after: ["Mild gum tenderness or sensitivity can happen for a day or two.", "Keep brushing gently twice a day and clean between teeth."],
    callIf: ["Bleeding or soreness that does not settle after a few days."]
  },
  {
    id: "filling", title: "Fillings and crowns",
    before: ["Eat a light meal beforehand.", "Tell us about any earlier reaction to anaesthetic."],
    after: ["Wait until numbness wears off before eating, so you do not bite your cheek or tongue.", "Avoid very hard or sticky food on a new or temporary crown.", "Sensitivity to hot and cold often fades over days."],
    callIf: ["Your bite feels high or uneven.", "Pain gets worse, or a filling or temporary crown comes off."]
  },
  {
    id: "root-canal", title: "Root canal treatment",
    before: ["Eat beforehand and take your regular medicines unless told otherwise.", "Tell us about swelling, fever or recent antibiotics."],
    after: ["Tenderness on biting is common for a few days.", "Take pain relief only as your dentist advised.", "Return to finish the filling or crown to protect the tooth."],
    callIf: ["Swelling, fever, or severe or increasing pain."]
  },
  {
    id: "extraction", title: "Extraction and oral surgery",
    before: ["Tell us about blood thinners, diabetes, heart conditions or pregnancy.", "Arrange a ride home if sedation has been planned."],
    after: ["Bite firmly on clean gauze to control bleeding.", "For 24 hours: no rinsing, spitting, straws, smoking or hot food.", "Use a cold pack on the cheek; after 24 hours rinse gently with warm salt water."],
    callIf: ["Bleeding that does not stop with firm pressure.", "Fever, spreading swelling, or pain that worsens after day three.", "Difficulty breathing or swallowing: go to the nearest hospital immediately."]
  },
  {
    id: "implant", title: "Dental implants",
    before: ["A scan and medical history review are needed first.", "Stop smoking if you can, as it affects healing."],
    after: ["Follow the soft-diet and cleaning instructions given to you.", "Do not press on the implant site with your tongue or fingers.", "Attend every healing review."],
    callIf: ["The implant or healing cap feels loose.", "Ongoing bleeding, fever or increasing swelling."]
  },
  {
    id: "whitening", title: "Teeth whitening",
    before: ["Have a check-up and cleaning first.", "Mention sensitivity, fillings or crowns: whitening does not change their colour."],
    after: ["Avoid tea, coffee, curry, red wine and tobacco for about 48 hours.", "Temporary sensitivity is common."],
    callIf: ["Strong sensitivity or gum irritation lasting more than a few days."]
  },
  {
    id: "braces", title: "Braces and clear aligners",
    before: ["Any decay or gum problem should be treated first.", "Photos, scans and a bite assessment are part of planning."],
    after: ["Wear aligners for the hours your dentist prescribes and remove them to eat.", "With braces, avoid hard and sticky food and clean around every bracket.", "Wear retainers as instructed after treatment."],
    callIf: ["A broken bracket or wire, a lost aligner, or an ulcer that does not heal."]
  }
];

export const EXISTING_PATIENT_ACTIONS = [
  { title: "Change or cancel a visit", text: "Message us with your name and appointment time.", message: "Hello Smile Hub, I am an existing patient and need to change my appointment." },
  { title: "Pain or a problem after treatment", text: "Tell us what was done, when, and what you feel now.", message: "Hello Smile Hub, I am an existing patient and have a problem after my treatment." },
  { title: "Ask about your next stage fee", text: "We will check your treatment plan.", message: "Hello Smile Hub, I am an existing patient and would like the fee for my next treatment stage." },
  { title: "Request records or X-rays", text: "We will confirm your identity before sharing anything.", message: "Hello Smile Hub, I am an existing patient and would like a copy of my dental records." }
];

export const PACKAGES = [
  { name: "New patient check", for: "First visit or a long gap", includes: ["Clinical exam and digital scan", "Treatment plan discussion", "Written fee estimate"] },
  { name: "Family preventive", for: "Parents and children", includes: ["Check-ups for each family member", "Cleaning or fluoride as needed", "Home care advice"] },
  { name: "Wedding and event smile", for: "Start a few months before the date", includes: ["Smile assessment and timeline", "Cleaning and whitening if suitable", "Bonding or veneer options if needed"] },
  { name: "Visiting patient plan", for: "Living abroad or outside Kandy", includes: ["Remote first questions on WhatsApp", "Visit schedule planned around your stay", "Written plan and aftercare notes to take home"] }
];

export const PAYMENT_METHODS = ["Cash", "Visa and MasterCard credit or debit cards", "Online bank transfer", "Mobile payment gateways at the clinic", "Instalments for multi-stage treatment (ask us for terms)"];

export const TRAVEL_INFO = [
  { title: "Getting here", text: `${siteSettings.addressLines.join(", ")}. Kandy traffic is heavy at peak times, so allow extra time.` },
  { title: "From Colombo airport", text: "Kandy is usually several hours from Bandaranaike International Airport (CMB) by road. You can also travel to Kandy by train from Colombo." },
  { title: "Visa", text: "Most visitors need an Electronic Travel Authorisation (ETA) before they arrive. Rules and fees vary by nationality and change, so check only the official site, eta.gov.lk." },
  { title: "Planning treatment", text: "Some treatments, such as implants, need more than one visit months apart. Send us your dates and any reports before booking flights." },
  { title: "Where to stay", text: "Kandy has hotels and guesthouses at many price levels. Ask us and we can tell you which areas are convenient for the clinic." }
];

export const EMERGENCY_NOTE = "For difficulty breathing or swallowing, heavy bleeding that will not stop, a head or jaw injury, or swelling spreading to the eye or neck, go to the nearest hospital or call 1990 (Suwa Seriya ambulance) immediately.";
