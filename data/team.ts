export interface TeamMember {
  id: string;
  name: string;
  title: string;
  role: string;
  bio: string;
  philosophy: string;
  credentials: string[];
  specialties: string[];
  image: string;
  featured?: boolean;
  slmcRegNo?: string;
}

export const CLINICAL_TEAM: TeamMember[] = [
  {
    "id": "lead-dentist",
    "name": "Dr. Lakmina Ekanayake",
    "title": "BDS (Peradeniya)",
    "role": "Lead Dentist & Clinical Director",
    "bio": "Leading gentle, technology-supported dentistry in Kandy with over 12 years of clinical experience in smile makeovers and implant surgery.",
    "philosophy": "Dentistry should never feel intimidating. We combine absolute clinical precision with a calming, empathetic environment so every patient leaves smiling.",
    "credentials": [
      "BDS (Peradeniya)",
      "MSc Aesthetic Dentistry (UK)",
      "Certified Implantology Fellow",
      "Member of International Association for Dental Research"
    ],
    "specialties": [
      "Bespoke Porcelain Veneers",
      "3D Guided Implant Surgery",
      "Full Mouth Rehabilitation",
      "Digital Smile Design"
    ],
    "image": "/images/team/lakmina-ekanayake-placeholder.svg",
    "featured": true
  },
  {
    "id": "orthodontic-specialist",
    "name": "Dr. Sankalpa Gamage",
    "title": "BDS, MD (OMFS)",
    "role": "Specialist Oral & Maxillofacial Surgeon",
    "bio": "",
    "philosophy": "",
    "credentials": [
      "BDS Dental Surgery",
      "Certified Clear Aligner Specialist",
      "Senior Member Sri Lanka Dental Association"
    ],
    "specialties": [
      "Smile Hub Clear Aligners",
      "Adult Aesthetic Braces",
      "Interceptive Pediatric Orthodontics",
      "Bite Alignment Correction"
    ],
    "image": "/images/team/sankalpa-gamage.webp",
    "featured": true
  },
  {
    "id": "pediatric-hygiene-lead",
    "name": "Dr. Kasun Gunawardena",
    "title": "BDS, Dip. Pediatric Dentistry",
    "role": "Family Preventive & Hygiene Lead",
    "bio": "Dedicated to building positive dental experiences for young children and families, focusing on prevention and comfortable maintenance.",
    "philosophy": "Building healthy dental habits early in life creates a lifetime of fearless, healthy smiles.",
    "credentials": [
      "BDS Dental Surgery",
      "Diploma in Pediatric Oral Health",
      "Hygiene & Infection Protocol Certified"
    ],
    "specialties": [
      "Gentle Kids Dentistry",
      "Preventive Sealants & Fluoride",
      "Periodontal Scaling & Maintenance",
      "Oral Health Education"
    ],
    "image": "/images/team/kasun-gunawardena-placeholder.svg",
    "featured": false
  }
];
