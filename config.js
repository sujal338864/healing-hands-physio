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

  // Replace these placeholders with your actual details before publishing
  physiotherapist: {
    name: "Dr. Poonam Yadav",
    qualification: "BPT (Baroda Medical College), MPT (Sumandeep Vidyapeeth)",
    specialization: "Ortho-Sports",
    experience: "1+ Year (100+ Patients Treated)",
    photoPath: "assets/poonam.jpg",
    bio: "Providing attentive, one-on-one physiotherapy assessments and guided rehabilitation sessions in the comfort of your home across Vadodara.",
  },

  serviceLocation: "Vadodara, Gujarat, India",
  serviceAreas: [
    "Alkapuri",
    "Akota",
    "Gotri",
    "Manjalpur",
    "Karelibaug",
    "Fatehgunj",
    "Waghodia Road",
    "Vasna-Bhayli Road",
  ],

  services: [
    {
      title: "Back and Neck Pain",
      description:
        "Assessment and guided exercises for posture-related stiffness, lower back discomfort, and cervical strain.",
      icon: "spine",
    },
    {
      title: "Joint Pain Management",
      description:
        "Supportive mobility work and strengthening plans for knee, shoulder, hip, and ankle discomfort.",
      icon: "joint",
    },
    {
      title: "Sports Injury Rehabilitation",
      description:
        "Structured recovery programs to help restore strength, flexibility, and safe movement after strain or sprain.",
      icon: "sports",
    },
    {
      title: "Post-Surgery Rehabilitation",
      description:
        "Progressive home-based physiotherapy following orthopaedic procedures, coordinated with your doctor's guidance.",
      icon: "rehab",
    },
    {
      title: "Elderly Physiotherapy Care",
      description:
        "Gentle balance, gait, and functional mobility sessions tailored for senior comfort and safety at home.",
      icon: "elderly",
    },
    {
      title: "Home-Based Rehabilitation",
      description:
        "Personalized one-on-one sessions designed around your daily routine and home environment.",
      icon: "home",
    },
  ],

  defaultHelpMessage:
    "Hello, I have a question about physiotherapy home visits in Vadodara.",

  bookingPayment: {
    enabled: true,
    amountInr: 200,
    upiId: "9316893439@ptsbi",
    payeeName: "Healing Hands By Dr. Poonam",
    note: "Physiotherapy Home Visit Consultation",
  },
};
