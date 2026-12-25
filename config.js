/**
 * Central Business Configuration
 * Edit all physiotherapist details, WhatsApp number, services, and areas here.
 * Do not hardcode phone numbers or personal details in HTML or script.js.
 */
const SITE_CONFIG = {
  brandName: "Healing Hands By Dr. Poonam",
  tagline: "Home Visits Only • Vadodara, Gujarat",

  // Format: Country code + 10-digit mobile number (no +, spaces, or dashes)
  whatsappNumber: "916354376434",
  displayPhone: "+91 63543 76434",

  physiotherapist: {
    name: "Dr. Poonam Yadav",
    qualification: "BPT (Baroda Medical College), MPT (Sumandeep Vidyapeeth)",
    specialization: "ORTHO-SPORTS & COMT",
    certifications: "Cupping Therapy, Dry Needling, Kinesio Taping",
    experience: "4+ Years (500+ Patients Treated)",
    license: {
      summary: "Registered — Gujarat State Council for Physiotherapy (Reg. No: GPC-17597)",
      practitionerName: "Dr. Poonam Jangbhadur Yadav (P.T.)",
      qualification: "Bachelor of Physiotherapy",
      council: "Gujarat State Council for Physiotherapy",
      registrationNo: "GPC-17597",
      registrationDate: "19/06/2023",
      validUntil: "31/12/2027",
    },
    photoPath: "assets/poonam.jpg",
    bio: "Providing attentive, one-on-one physiotherapy assessments and guided rehabilitation sessions in the comfort of your home across Vadodara.",
  },

  serviceLocation: "Vadodara, Gujarat, India",
  serviceAreas: [
    "Waghodia Road",
    "Ajwa Road",
    "Alkapuri",
    "Akota",
    "Gotri",
    "Manjalpur",
    "Karelibaug",
    "Fatehgunj",
    "Vasna-Bhayli Road",
  ],

  services: [
    {
      title: "Back and Neck Pain",
      description:
        "Assessment and guided exercises for posture-related stiffness, lower back discomfort, and cervical strain.",
    },
    {
      title: "Sports Injury Rehabilitation",
      description:
        "Structured recovery programs to help restore strength, flexibility, and safe movement after strain or sprain.",
    },
    {
      title: "Post-Surgery Rehabilitation",
      description:
        "Progressive home-based physiotherapy after orthopaedic procedures, including Total Knee Replacement (TKR) and Total Hip Replacement (THR), coordinated with your doctor's guidance.",
    },
    {
      title: "Elderly Physiotherapy Care",
      description:
        "Gentle balance, gait, and functional mobility sessions tailored for senior comfort and safety at home.",
    },
    {
      title: "Fitness Training",
      description:
        "Guided strength, flexibility, posture, and functional fitness training tailored to your goals and home routine.",
    },
    {
      title: "Advance Therapies",
      description:
        "Evidence-informed manual therapy and targeted movement techniques tailored to support pain relief and functional recovery.",
    },
    {
      title: "Dry Needling, Cupping & Kinesio Taping",
      description:
        "Specialized myofascial release, dry needling, cupping therapy, and kinesio taping to reduce muscle tightness and support joint movement.",
    },
    {
      title: "Neuro Rehabilitation",
      description:
        "Focused home physiotherapy for stroke / paralysis, balance and mobility disorders, incoordination problems, facial palsy, muscular conditions, and Parkinson's.",
    },
    {
      title: "Cardio Rehabilitation",
      description:
        "Guided breathing exercises, endurance building, and safe stamina recovery for cardiac and respiratory wellness.",
    },
    {
      title: "Women's Health Physiotherapy",
      description:
        "Supportive pre-natal and post-natal physiotherapy management for strength, posture, and comfortable recovery.",
    },
  ],

  galleryImages: [],

  defaultHelpMessage:
    "Hello, I have a question about physiotherapy home visits in Vadodara.",
};
