import { IconName } from "@/types/site";

type NavItem = {
  label: string;
  href: string;
};

type Service = {
  name: string;
  icon: IconName;
  duration: string;
  bestFor: string;
  startingPrice: string;
  description: string;
};

type Testimonial = {
  name: string;
  location: string;
  quote: string;
  rating: number;
};

type Faq = {
  question: string;
  answer: string;
};

type OpenHour = {
  label: string;
  days: string[];
  open: string;
  close: string;
};

type PageSeo = {
  title: string;
  description: string;
};

const business = {
  // EDIT THIS: Business name
  name: "Feel at Home Spa Tacloban",
  tagline: "Premium Massage and Wellness in Tacloban City",
  type: "Massage and Wellness Spa",
  // EDIT THIS: Live website URL after Vercel deployment
  siteUrl: "https://feelathomespatacloban.vercel.app",
  // EDIT THIS: Facebook page URL
  facebookUrl: "https://www.facebook.com/feelathomespatacloban",
  // EDIT THIS: Business phone number
  phoneDisplay: "+63 926 714 6568",
  // EDIT THIS: Business call link
  phoneLink: "tel:+639267146568",
  // EDIT THIS: Business SMS link
  smsLink: "sms:+639267146568",
  // EDIT THIS: Messenger link if different from Facebook page
  messengerLink: "https://www.facebook.com/feelathomespatacloban",
  // EDIT THIS: Exact street address
  addressLine: "P. Burgos Street, Downtown Area",
  locality: "Tacloban City",
  region: "Leyte",
  country: "Philippines",
  serviceArea: "Tacloban City and nearby Leyte areas",
  mapEmbedUrl: "https://www.google.com/maps?q=Tacloban+City+Leyte&output=embed",
  openHours: [
    {
      label: "Monday to Sunday",
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      open: "10:00",
      close: "22:00",
    },
  ] satisfies OpenHour[],
};

export const siteContent = {
  business,
  seo: {
    defaultTitle: "Feel at Home Spa Tacloban | Relax, Recover, Rebalance",
    defaultDescription:
      "Book a premium massage and wellness experience in Tacloban City. Clean rooms, professional therapists, and transparent pricing.",
    ogImage: "/images/og-cover-placeholder.svg",
    pages: {
      home: {
        title: "Home",
        description:
          "Mobile-first premium spa website for Feel at Home Spa Tacloban with fast booking and instant contact options.",
      },
      services: {
        title: "Services",
        description:
          "Explore massage and wellness services with durations, best-for guidance, and transparent starting prices.",
      },
      booking: {
        title: "Book Appointment",
        description:
          "Submit a booking request in under a minute. We confirm through Messenger or SMS shortly after submission.",
      },
      about: {
        title: "About Us",
        description:
          "Learn the story, values, and service promise behind Feel at Home Spa Tacloban.",
      },
      gallery: {
        title: "Gallery",
        description:
          "See photo placeholders for treatment rooms, ambiance, and client experience. Easy to replace anytime.",
      },
      contact: {
        title: "Contact",
        description:
          "Find our location, opening hours, phone details, and direct links for Messenger, call, and SMS.",
      },
    } satisfies Record<string, PageSeo>,
  },
  navItems: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Book Appointment", href: "/book-appointment" },
    { label: "About", href: "/about" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
  hero: {
    eyebrow: "Premium Massage and Wellness in Tacloban",
    heading: "Your calming reset starts here",
    subheading:
      "Step into a clean, professional, and deeply relaxing spa designed to ease body pain, reduce stress, and improve sleep quality.",
    primaryCta: "Book Appointment",
    secondaryCta: "Message on Facebook",
    tertiaryCta: "Call Now",
    urgencyNote: "Only 6 prime evening slots left today",
    stats: [
      { value: "4.9/5", label: "Client Rating" },
      { value: "1,500+", label: "Sessions Completed" },
      { value: "10:00-22:00", label: "Open Daily" },
    ],
    highlightPoints: [
      "Clean and peaceful treatment rooms",
      "Friendly, trained therapists",
      "Private and safe environment",
    ],
  },
  trustBar: ["Clean", "Professional Therapists", "Safe and Relaxing", "Affordable"],
  services: [
    {
      name: "Swedish Massage",
      icon: "lotus",
      duration: "60 / 90 mins",
      bestFor: "Stress relief and light body tension",
      startingPrice: "Starting at PHP ___",
      description: "Gentle full-body strokes that leave your body light and your mind calm.",
    },
    {
      name: "Deep Tissue Massage",
      icon: "muscle",
      duration: "60 / 90 mins",
      bestFor: "Chronic tightness and muscle pain",
      startingPrice: "Starting at PHP ___",
      description:
        "Focused pressure work for knots and stiffness, ideal after long hours of work.",
    },
    {
      name: "Hot Stone Therapy",
      icon: "stone",
      duration: "75 / 90 mins",
      bestFor: "Deep relaxation and muscle recovery",
      startingPrice: "Starting at PHP ___",
      description: "Warm stones and flowing strokes help release deep tension.",
    },
    {
      name: "Foot Reflexology",
      icon: "foot",
      duration: "45 / 60 mins",
      bestFor: "Tired feet and circulation support",
      startingPrice: "Starting at PHP ___",
      description: "Targeted pressure points to refresh the whole body through foot therapy.",
    },
    {
      name: "Ventosa / Cupping",
      icon: "cupping",
      duration: "45 / 60 mins",
      bestFor: "Muscle stiffness and recovery",
      startingPrice: "Starting at PHP ___",
      description: "Traditional cupping support for heavy shoulders, back strain, and fatigue.",
    },
    {
      name: "Home Service Massage",
      icon: "home",
      duration: "60 / 90 mins",
      bestFor: "Clients who prefer in-home comfort",
      startingPrice: "Starting at PHP ___",
      description: "Wellness treatments brought to your home in selected Tacloban locations.",
    },
  ] satisfies Service[],
  homeSections: {
    bookingSteps: [
      {
        title: "Choose your service",
        description:
          "Pick the massage type, preferred date, and time that best fits your schedule.",
        icon: "calendar" as IconName,
      },
      {
        title: "Send your request",
        description: "Submit the form or reach us directly through Messenger, call, or SMS.",
        icon: "message" as IconName,
      },
      {
        title: "Get confirmed fast",
        description:
          "Our team confirms your appointment and shares final details within the agreed response time.",
        icon: "check" as IconName,
      },
    ],
    benefits: [
      {
        title: "Pain Relief",
        description:
          "Targeted techniques help reduce back, neck, and shoulder discomfort from daily routines.",
        icon: "heart" as IconName,
      },
      {
        title: "Stress Reduction",
        description:
          "Soothing pressure and a calm environment lower stress and mental fatigue after a busy day.",
        icon: "waves" as IconName,
      },
      {
        title: "Sleep Improvement",
        description:
          "Regular massage sessions can help calm your nervous system and support deeper rest.",
        icon: "moon" as IconName,
      },
    ],
    promoBanner: {
      // EDIT THIS: Promo headline
      headline: "Limited Offer: Weekday Wellness Deal",
      // EDIT THIS: Promo details
      text: "Book any 90-minute massage today and get a free 15-minute foot upgrade.",
      buttonLabel: "Claim This Offer",
      buttonHref: "/book-appointment",
    },
    transparentPricing: {
      title: "No hidden fees. Transparent pricing every time.",
      points: [
        "Service rates are explained before your session starts.",
        "No surprise add-ons without your approval.",
        "You can confirm final pricing through Messenger before visiting.",
      ],
    },
    locationCardTitle: "Visit us in Tacloban City",
  },
  bookingPage: {
    heading: "Book your relaxing session in minutes",
    subheading:
      "Fill out the booking form and we will confirm your schedule through Messenger or SMS.",
    confirmationTime: "15 to 30 minutes during business hours",
    serviceOptions: [
      "Swedish Massage",
      "Deep Tissue Massage",
      "Hot Stone Therapy",
      "Foot Reflexology",
      "Ventosa / Cupping",
      "Home Service Massage",
    ],
    branchOptions: [
      "Tacloban Main Branch",
      "Home Service (Selected Areas)",
      "Not sure yet",
    ],
    nextSteps: [
      "Submit your preferred service, date, and time.",
      "Wait for our team to confirm availability.",
      "Receive final instructions through Messenger or SMS.",
    ],
    submitLabel: "Submit Booking Request",
    successTitle: "Booking request received",
    successBody:
      "Thank you for choosing Feel at Home Spa Tacloban. We will confirm your schedule via Messenger or SMS.",
  },
  aboutPage: {
    heading: "A spa experience built around comfort and trust",
    storyTitle: "Our story",
    story:
      "Feel at Home Spa Tacloban was created to give locals and visitors a premium wellness space that feels warm, clean, and approachable. Every treatment is designed to help guests recover from stress, body pain, and long workdays.",
    valuesTitle: "Our values",
    values: [
      {
        title: "Cleanliness First",
        description: "Fresh linens, sanitized tools, and tidy rooms for every session.",
        icon: "sparkle" as IconName,
      },
      {
        title: "Professional Care",
        description: "Experienced therapists who listen to your comfort level and goals.",
        icon: "therapist" as IconName,
      },
      {
        title: "Safe Relaxation",
        description: "A private, peaceful atmosphere where you can fully unwind.",
        icon: "shield" as IconName,
      },
    ],
    whyChooseTitle: "Why clients keep coming back",
    whyChooseItems: [
      "Consistent quality of massage pressure and service delivery.",
      "Friendly front-desk support and quick confirmations.",
      "Flexible options including in-spa and home service bookings.",
      "Transparent rates with clear treatment recommendations.",
    ],
  },
  galleryPage: {
    heading: "Gallery",
    subheading: "Preview our ambiance and treatment spaces",
    editNote:
      "These are image placeholders. Replace files in /public/images and keep the same filenames for instant updates.",
    images: [
      {
        src: "/images/gallery-01-placeholder.svg",
        alt: "Reception area placeholder",
        caption: "Calm reception and lounge space",
      },
      {
        src: "/images/gallery-02-placeholder.svg",
        alt: "Massage room placeholder",
        caption: "Private treatment room setup",
      },
      {
        src: "/images/gallery-03-placeholder.svg",
        alt: "Foot reflex area placeholder",
        caption: "Foot reflexology corner",
      },
      {
        src: "/images/gallery-04-placeholder.svg",
        alt: "Hot stone preparation placeholder",
        caption: "Hot stone therapy preparation",
      },
      {
        src: "/images/gallery-05-placeholder.svg",
        alt: "Relax lounge placeholder",
        caption: "Post-treatment relaxing area",
      },
      {
        src: "/images/gallery-06-placeholder.svg",
        alt: "Therapist setup placeholder",
        caption: "Professional therapist setup",
      },
      {
        src: "/images/gallery-07-placeholder.svg",
        alt: "Aromatherapy oils placeholder",
        caption: "Aromatherapy essentials",
      },
      {
        src: "/images/gallery-08-placeholder.svg",
        alt: "Home service kit placeholder",
        caption: "Home service massage kit",
      },
    ],
  },
  contactPage: {
    heading: "Contact Feel at Home Spa Tacloban",
    subheading: "Book fast through Messenger, call, SMS, or the booking page.",
    cards: [
      {
        title: "Call Us",
        value: business.phoneDisplay,
        href: business.phoneLink,
        icon: "phone" as IconName,
      },
      {
        title: "Message on Facebook",
        value: "Feel at Home Spa Tacloban",
        href: business.facebookUrl,
        icon: "message" as IconName,
      },
      {
        title: "Send SMS",
        value: "Text your preferred schedule",
        href: business.smsLink,
        icon: "message" as IconName,
      },
      {
        title: "Location",
        value: `${business.locality}, ${business.region}, ${business.country}`,
        href: "https://maps.google.com/?q=Tacloban+City+Leyte",
        icon: "mapPin" as IconName,
      },
    ],
  },
  testimonials: [
    {
      name: "Mae R.",
      location: "Tacloban City",
      quote:
        "Super relaxing and very clean spa. The therapist adjusted pressure exactly how I asked. Worth every peso.",
      rating: 5,
    },
    {
      name: "Carlo D.",
      location: "Palo, Leyte",
      quote:
        "I came in with back pain from work and left feeling lighter. Staff is polite and booking was smooth.",
      rating: 5,
    },
    {
      name: "Jen A.",
      location: "Tacloban City",
      quote:
        "Feels premium but still affordable. I like that pricing is clear and there are no surprise charges.",
      rating: 5,
    },
  ] satisfies Testimonial[],
  faqs: [
    {
      question: "Do I need to book in advance?",
      answer:
        "Walk-ins may be accepted, but advance booking is highly recommended to secure your preferred therapist and time slot.",
    },
    {
      question: "How long does booking confirmation take?",
      answer:
        "We usually confirm within 15 to 30 minutes during operating hours via Messenger or SMS.",
    },
    {
      question: "Do you offer home service massage?",
      answer:
        "Yes. Home service is available in selected areas. Message us with your location for availability and travel fees if any.",
    },
    {
      question: "What should I wear during the session?",
      answer:
        "Comfortable clothing is recommended. For full-body massages, we provide guidance and proper draping for privacy.",
    },
    {
      question: "Can I choose my massage pressure level?",
      answer:
        "Yes. Please tell your therapist if you prefer light, medium, or strong pressure for your comfort.",
    },
    {
      question: "Are your rates final?",
      answer:
        "Yes. We practice transparent pricing and discuss final service rates before treatment starts.",
    },
  ] satisfies Faq[],
  ctaStrip: {
    heading: "Ready to feel better today?",
    text: "Book your session now and enjoy a calm, premium, and stress-free spa experience in Tacloban.",
    primaryLabel: "Book Appointment",
    secondaryLabel: "Message Us",
  },
  leadPopup: {
    storageKey: "feel_spa_popup_seen_v1",
    delayMs: 8000,
    headline: "Get PHP ___ OFF on your first massage",
    text: "Limited for new clients. Book today and claim your first-visit discount.",
    primaryLabel: "Book Now",
  },
  footer: {
    description:
      "Feel at Home Spa Tacloban delivers premium massage and wellness services focused on comfort, care, and trusted results.",
    ctaLabel: "Book Now",
  },
};
