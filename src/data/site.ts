export interface NavLink {
  label: string;
  href: string;
}

export interface TrustHighlight {
  id: 'rating' | 'hygiene' | 'diagnostics' | 'pricing';
  title: string;
  detail: string;
}

export interface TreatmentItem {
  id: string;
  title: string;
  benefit: string;
  priceLabel: string;
  feeNote?: string;
}

export interface TreatmentCategory {
  id: string;
  label: string;
  shortLabel: string;
  description: string;
  items: TreatmentItem[];
}

export interface StandardItem {
  id: 'autoclave' | 'diagnostics' | 'endodontics' | 'pricing';
  number: string;
  title: string;
  detail: string;
}

export interface DoctorProfile {
  name: string;
  credentials: string;
  experience: string;
  role: string;
  bio: string;
  philosophy: string;
  credentialPills: string[];
  image: string;
  imageAlt: string;
  isSample: boolean;
  sampleLabel: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SiteConfig {
  demoBanner: string;
  clinic: {
    name: string;
    shortName: string;
    tagline: string;
    shortLocation: string;
    locality: string;
    address: string;
    city: string;
    state: string;
    postalCode: string;
    hours: string;
    hoursShort: string;
    phoneDisplay: string;
    phoneHref: string;
    whatsappNumber: string;
    whatsappDefaultMessage: string;
    emailDisplay: string;
    mapPlaceholderNote: string;
    mapEmbedUrl: string;
    directionsUrl: string;
  };
  seo: {
    title: string;
    description: string;
    keywords: string;
    geoRegion: string;
    geoPlacename: string;
    geoPosition: string;
    icbm: string;
    siteUrl: string;
    ogImage: string;
  };
  navLinks: NavLink[];
  hero: {
    locationPill: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    primaryCtaHref: string;
    secondaryCta: string;
    image: string;
    imageAlt: string;
    floatingBadgeTitle: string;
    floatingBadgeSubtitle: string;
  };
  trustHighlights: TrustHighlight[];
  treatments: {
    eyebrow: string;
    heading: string;
    intro: string;
    pricingDisclaimer: string;
    categories: TreatmentCategory[];
  };
  doctor: DoctorProfile;
  hygiene: {
    eyebrow: string;
    heading: string;
    intro: string;
  };
  sterilizationStandards: StandardItem[];
  faq: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: FaqItem[];
  };
  booking: {
    eyebrow: string;
    heading: string;
    intro: string;
    formTitle: string;
    formSubtitle: string;
    formHelperNote: string;
    preferredSlots: string[];
  };
}

export const siteConfig: SiteConfig = {
  demoBanner:
    'Demo Website — Sample Concept for Dental & Healthcare Clinics (Gurugram)',
  clinic: {
    name: 'Aurelia Dental Studio',
    shortName: 'Aurelia',
    tagline: 'Sushant Lok · Gurugram',
    shortLocation: 'Sector 43 · Sushant Lok, Gurugram',
    locality: 'Sushant Lok Phase 1, Sector 43',
    address: 'Sushant Lok Phase 1, Sector 43, Gurugram, Haryana 122009',
    city: 'Gurugram',
    state: 'Haryana',
    postalCode: '122009',
    hours: 'Mon – Sat · 10:00 AM – 8:00 PM | Sun by Appointment',
    hoursShort: 'Mon–Sat 10 AM – 8 PM · Sun Appt.',
    phoneDisplay: '+91 99999 00000 (Demo)',
    phoneHref: 'tel:+919999900000',
    whatsappNumber: '919999900000',
    whatsappDefaultMessage:
      'Hello Aurelia Dental Studio, I would like to enquire about booking a dental consultation (Demo).',
    emailDisplay: 'care@aureliadental-demo.example',
    mapPlaceholderNote:
      'Embedded Google Maps placeholder — Sushant Lok Phase 1, Sector 43, Gurugram 122009 (Swap with your verified clinic Maps embed URL).',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Sushant%20Lok%20Phase%201%20Sector%2043%20Gurugram&t=&z=14&ie=UTF8&iwloc=&output=embed',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Sushant+Lok+Phase+1+Sector+43+Gurugram+Haryana+122009',
  },
  seo: {
    title:
      'Aurelia Dental Studio — Sushant Lok, Gurugram | Gentle Modern Dentistry (Demo)',
    description:
      'Sample concept website for Aurelia Dental Studio in Sushant Lok Phase 1, Sector 43, Gurugram. Gentle painless dental care, Class-B sterilization, clear aligners, implants, and transparent INR pricing.',
    keywords:
      'dental clinic Sushant Lok Gurugram, dentist Sector 43 Gurugram, painless root canal Gurugram, clear aligners Gurugram, dental implants Sector 43, kids dentist Gurugram',
    geoRegion: 'IN-HR',
    geoPlacename: 'Gurugram',
    geoPosition: '28.4595;77.0844',
    icbm: '28.4595, 77.0844',
    siteUrl: 'https://aurelia-dental-demo.example',
    ogImage: '/images/hero-clinic.webp',
  },
  navLinks: [
    { label: 'Treatments', href: '#treatments' },
    { label: 'Doctor', href: '#doctor' },
    { label: 'Hygiene', href: '#hygiene' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Book', href: '#book' },
  ],
  hero: {
    locationPill: 'Sector 43 · Sushant Lok, Gurugram',
    headline: 'Gentle, Modern Dentistry Built Around Your Comfort.',
    subheadline:
      'Thoughtful, unhurried dental care with digital low-radiation scans, strict Class-B sterilization, and clear upfront ₹ estimates before every treatment.',
    primaryCta: 'Book Appointment',
    primaryCtaHref: '#book',
    secondaryCta: 'WhatsApp Clinic (Demo)',
    image: '/images/hero-clinic.webp',
    imageAlt:
      'Sunlit boutique dental studio interior in warm ivory plaster, pale oak cabinetry, indoor greenery, and subtle deep teal accents',
    floatingBadgeTitle: 'Class-B Sterilized · Digital Scans',
    floatingBadgeSubtitle: 'Hospital-grade hygiene protocol',
  },
  trustHighlights: [
    {
      id: 'rating',
      title: '4.9★ Patient Care Standard',
      detail: 'Sample comfort-first care benchmark',
    },
    {
      id: 'hygiene',
      title: '100% Class-B Autoclave Hygiene',
      detail: 'Vacuum sterilization for every instrument',
    },
    {
      id: 'diagnostics',
      title: 'Digital Painless Diagnostics',
      detail: 'Low-dose RVG, OPG & intraoral scanning',
    },
    {
      id: 'pricing',
      title: 'Transparent ₹ Pricing',
      detail: 'Written upfront plan before treatment',
    },
  ],
  treatments: {
    eyebrow: 'Treatments & Indicative Fees',
    heading: 'Clear dental care tailored to everyday comfort.',
    intro:
      'Browse our core treatments by category. Every visit begins with a calm examination and a written treatment plan with indicative Gurugram charges.',
    pricingDisclaimer:
      'Indicative consultation & treatment charges — exact plan shared after clinical examination.',
    categories: [
      {
        id: 'general',
        label: 'General & Painless Care',
        shortLabel: 'General & Painless',
        description:
          'Preventive check-ups and gentle restorative care focused on keeping natural teeth healthy and pain-free.',
        items: [
          {
            id: 'consultation',
            title: 'Consultation & Digital Scan',
            benefit:
              'Comprehensive oral exam with high-clarity digital diagnostics and a calm walkthrough of options.',
            priceLabel: '₹500',
            feeNote: 'Indicative fee',
          },
          {
            id: 'scaling',
            title: 'Scaling & Polishing',
            benefit:
              'Gentle ultrasonic plaque removal and smooth enamel polishing for fresher breath and healthier gums.',
            priceLabel: '₹1,500',
            feeNote: 'Indicative fee',
          },
          {
            id: 'root-canal',
            title: 'Painless Root Canal',
            benefit:
              'Precision rotary endodontics under local comfort anaesthesia to save natural teeth calmly.',
            priceLabel: 'from ₹4,500',
            feeNote: 'Starting fee',
          },
          {
            id: 'filling',
            title: 'Tooth-Coloured Filling',
            benefit:
              'Seamless composite restorations matched closely to your natural tooth shade for discreet durability.',
            priceLabel: 'from ₹1,200',
            feeNote: 'Starting fee',
          },
        ],
      },
      {
        id: 'cosmetic',
        label: 'Cosmetic & Smile Design',
        shortLabel: 'Cosmetic',
        description:
          'Subtle, natural-looking enhancements planned around your facial proportions and enamel health.',
        items: [
          {
            id: 'whitening',
            title: 'In-Clinic Teeth Whitening',
            benefit:
              'Sensitivity-conscious professional brightening designed to lift surface stains safely in a single visit.',
            priceLabel: 'from ₹6,500',
            feeNote: 'Starting fee',
          },
          {
            id: 'veneers',
            title: 'Porcelain Veneers',
            benefit:
              'Ultra-thin custom ceramic shells crafted to refine tooth shape, spacing, and balanced brightness.',
            priceLabel: 'from ₹12,000/tooth',
            feeNote: 'Starting fee',
          },
          {
            id: 'smile-makeover',
            title: 'Smile Makeover Consultation',
            benefit:
              'One-on-one digital smile assessment mapping realistic timelines, material choices, and cost estimates.',
            priceLabel: '₹800',
            feeNote: 'Indicative fee',
          },
        ],
      },
      {
        id: 'aligners',
        label: 'Aligners & Implants',
        shortLabel: 'Aligners & Implants',
        description:
          'Modern orthodontic alignment and dependable tooth replacement engineered for long-term bite comfort.',
        items: [
          {
            id: 'aligners',
            title: 'Clear Aligners',
            benefit:
              'Removable, discreet transparent trays digitally planned for gradual, comfortable teeth alignment.',
            priceLabel: 'from ₹45,000',
            feeNote: 'Starting fee',
          },
          {
            id: 'implant',
            title: 'Single Tooth Dental Implant',
            benefit:
              'Biocompatible titanium implant restoration designed to look, feel, and function like a natural root.',
            priceLabel: 'from ₹25,000',
            feeNote: 'Starting fee',
          },
          {
            id: 'zirconia-crown',
            title: 'Zirconia Crown',
            benefit:
              'Metal-free, high-strength ceramic crown offering crisp margins and natural light translucency.',
            priceLabel: 'from ₹7,500',
            feeNote: 'Starting fee',
          },
        ],
      },
      {
        id: 'kids',
        label: 'Kids Dentistry',
        shortLabel: 'Kids Dentistry',
        description:
          'Patient, fear-free dental visits crafted to build confident lifelong oral care habits for children.',
        items: [
          {
            id: 'paediatric-checkup',
            title: 'Paediatric Check-up & Fluoride',
            benefit:
              'Friendly growth check, gentle cleaning guidance, and protective fluoride varnish for young smiles.',
            priceLabel: '₹800',
            feeNote: 'Indicative fee',
          },
          {
            id: 'sealants',
            title: 'Pit & Fissure Sealants',
            benefit:
              'Quick, drill-free protective coating that shields cavity-prone molars during growing years.',
            priceLabel: '₹1,000',
            feeNote: 'Indicative fee',
          },
        ],
      },
    ],
  },
  doctor: {
    name: 'Dr. Meera Kapoor',
    credentials: 'MDS (Prosthodontics & Implantology)',
    experience: '12+ Years Clinical Experience',
    role: 'Lead Dentist & Studio Director',
    bio: 'Designed for patients who appreciate unhurried listening and clear clinical guidance, Dr. Meera Kapoor’s sample profile represents a modern, reassuring chairside philosophy built around comfort and conservative care.',
    philosophy:
      'Every appointment begins with a calm conversation, gentle diagnostics, and a written step-by-step plan—so you always understand what is needed, what can wait, and how every visit feels before treatment begins.',
    credentialPills: [
      'MDS · Prosthodontics & Implantology',
      '12+ Years Experience',
      'Anxiety-Free Pacing',
      'Explanation-First Care',
    ],
    image: '/images/doctor-portrait.webp',
    imageAlt:
      'Editorial portrait of an approachable Indian female dentist in a crisp white coat inside a sunlit modern dental clinic',
    isSample: true,
    sampleLabel: 'Sample Doctor Profile',
  },
  hygiene: {
    eyebrow: 'Sterilization & Technology Standards',
    heading: 'Clinical safety built into every visit.',
    intro:
      'Behind the calm interior sits a disciplined four-point hygiene and diagnostic workflow designed to keep every procedure predictable, gentle, and transparent.',
  },
  sterilizationStandards: [
    {
      id: 'autoclave',
      number: '01',
      title: 'Class-B Autoclave Sterilization',
      detail:
        'Multi-cycle vacuum autoclave sterilization with sealed, individually pouched instruments opened right at the chairside.',
    },
    {
      id: 'diagnostics',
      number: '02',
      title: 'Digital OPG & RVG Diagnostics',
      detail:
        'High-clarity chairside digital imaging supporting accurate diagnosis with noticeably reduced radiation exposure.',
    },
    {
      id: 'endodontics',
      number: '03',
      title: 'Painless Rotary Endodontics',
      detail:
        'Modern flexible instrumentation and thoughtful local comfort anaesthesia for shorter, calmer root canal sessions.',
    },
    {
      id: 'pricing',
      number: '04',
      title: 'Transparent Upfront Treatment Plans',
      detail:
        'A clear written breakdown of recommended steps, visit timelines, and indicative ₹ charges before any procedure starts.',
    },
  ],
  faq: {
    eyebrow: 'Patient Questions',
    heading: 'Helpful answers before you visit.',
    intro:
      'Clear, straightforward guidance on comfort, timelines, sterilization, and appointments at our Sushant Lok studio.',
    items: [
      {
        question: 'Is a root canal treatment painful?',
        answer:
          'Modern root canals are designed to be comfortable. With gentle local comfort anaesthesia, paced breaks, and flexible rotary endodontics, most patients describe the visit as similar to getting a routine filling—calm and manageable.',
      },
      {
        question: 'How long do clear aligners typically take?',
        answer:
          'Depending on crowding or spacing needs, clear aligner plans typically take between 6 and 14 months. After a digital scan and clinical check-up, your dentist shares an indicative timeline and tray plan tailored to your smile.',
      },
      {
        question: 'What sterilization protocol does the clinic follow?',
        answer:
          'Every reusable hand instrument passes through a multi-step cleaning and Class-B vacuum autoclave sterilization cycle, sealed in dated indicator pouches. Operatory surfaces are disinfected between every patient visit.',
      },
      {
        question: 'Are treatment charges shared upfront before starting?',
        answer:
          'Yes. After your examination and any required digital scan, you receive a written treatment plan outlining recommended options, timelines, and indicative ₹ charges—so there are no unexpected additions during treatment.',
      },
      {
        question: 'Do you offer Sunday or walk-in appointments?',
        answer:
          'Regular clinic hours are Mon – Sat, 10:00 AM – 8:00 PM. Walk-ins are welcome during working hours subject to chair availability, and Sunday visits are scheduled strictly by prior appointment for added convenience.',
      },
    ],
  },
  booking: {
    eyebrow: 'Appointments & Location',
    heading: 'Visit Sushant Lok Clinic & Book a Slot',
    intro:
      'Located conveniently in Sector 43, Sushant Lok Phase 1, Gurugram. Call, WhatsApp, or request a preferred time slot below.',
    formTitle: 'Request an Appointment Slot',
    formSubtitle:
      'Share your preferred timing and concern. Our reception team confirms availability promptly.',
    formHelperNote:
      "Demo preview — connects directly to your clinic's WhatsApp & reception email when live.",
    preferredSlots: [
      'Morning (10 AM – 1 PM)',
      'Afternoon (1 PM – 5 PM)',
      'Evening (5 PM – 8 PM)',
    ],
  },
};

export function getWhatsAppUrl(customMessage?: string): string {
  const message = customMessage ?? siteConfig.clinic.whatsappDefaultMessage;
  return `https://wa.me/${siteConfig.clinic.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
