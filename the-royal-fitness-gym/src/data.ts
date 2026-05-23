import { Trainer, Service, PricingPlan, Transformation, GalleryItem, Testimonial, FAQ } from './types';

export const LOCAL_INFO = {
  name: "The Royal Fitness Gym",
  phone: "03337571987",
  phoneFormatted: "+92 333 7571987",
  address: "3rd Floor, Junid Shopping Center, Main Station Rd, opposite Taxi Stand, Larkana, Pakistan",
  locationCode: "G6X6+75 Larkana, Pakistan",
  mapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3509.761755146158!2d68.2104337!3d27.5615833!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3934c38bc6f8cb79%3A0xe7f9ab7da64e1fb0!2sTaxi%20Stand%2C%20Larkana!5e0!3m2!1sen!2spk!4v1700000000000!5m2!1sen!2spk",
  whatsappUrl: "https://wa.me/923337571987?text=Hi%20Royal%20Fitness%20Gym%2C%20I'm%20interested%20in%20joining%20your%20premium%20gym.%20Please%20share%20membership%20details.",
  callUrl: "tel:03337571987",
  schedule: {
    gents: {
      days: "Monday - Saturday",
      hours: "04:00 PM - 11:30 PM",
      note: "Perfect for students, working professionals, and bodybuilding enthusiasts."
    },
    ladies: {
      days: "Monday - Saturday",
      hours: "10:00 AM - 03:00 PM",
      note: "100% private, highly secure environment with personal certified female trainer options."
    },
    sunday: "Closed for Deep Cleaning & Rest"
  }
};

export const SERVICES: Service[] = [
  {
    id: "muscle-building",
    title: "Muscle Building & Strength",
    description: "Designed for ultimate hypertrophy and power. Train with heavier loads in a curated environment with premium barbell stations, dumbbells up to 50kg, and custom mechanical cables.",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=800",
    iconName: "Dumbbell",
    benefits: [
      "Custom progression spreadsheets for key compound lifts",
      "Ergonomic plate-loaded hammer-strength press machines",
      "Proactive spotters and highly experienced fitness mentors"
    ]
  },
  {
    id: "weight-loss",
    title: "Vanguard Weight Loss Program",
    description: "High-metabolic intensity routines combining calculated cardio sprints, functional conditioning, and dynamic strength loops to shed fat while retaining lean muscle tone.",
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800",
    iconName: "Flame",
    benefits: [
      "Personal BMI tracking with monthly body composition assessments",
      "Targeted cardio regimes using premium incline treadmills",
      "Sustainable calorie-deficit meal plans adapted for Pakistani diets"
    ]
  },
  {
    id: "women-fitness",
    title: "Women's Private Fitness",
    description: "A completely dedicated private time-slot (10:00 AM - 03:00 PM) staffed exclusively by female support. Focus on posture, general conditioning, core vitality, and lifting confidence.",
    image: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80&w=800",
    iconName: "Sparkles",
    benefits: [
      "100% secure, fully curtained and secure premises",
      "Expert female trainers guiding weight training and cardio",
      "Post-pregnancy fitness rehabilitation and strength plans"
    ]
  },
  {
    id: "personal-training",
    title: "Elite 1-on-1 Coaching",
    description: "Work directly with our legendary head trainers. Every single workout is programmed specifically around your structural leverages, lifestyle, and individual target goals.",
    image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=800",
    iconName: "Crown",
    benefits: [
      "Intimate custom exercise tracking via Whatsapp priority alerts",
      "Weekly video posture analysis for squats, deadlifts, and presses",
      "Advanced sports nutritional supplementation blueprint"
    ]
  },
  {
    id: "diet-guidance",
    title: "Pakistani Diet & Nutrition Guide",
    description: "Throw away complex, hard-to-find international meal preps. We calculate macro-nutrients using affordable, local staple foods found in every Larkana home.",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=800",
    iconName: "Apple",
    benefits: [
      "Healthy high-protein alternatives utilizing Roti, Daal, Beef, Chicken, and Eggs",
      "Individual calorie calculation target sheets",
      "Continuous hydration and vitamin tracking"
    ]
  },
  {
    id: "cardio-training",
    title: "High-Performance Cardio",
    description: "Build exceptional lung capacity and active heart efficiency using high-tech commercial stepmills, cross trainers, and automatic rowing modules.",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=800",
    iconName: "TrendingUp",
    benefits: [
      "Live heart rate percentage optimization guidance",
      "High intensity interval training (HIIT) circuits",
      "Improves endurance, stamina, and deep respiratory health"
    ]
  }
];

export const TRAINERS: Trainer[] = [
  {
    id: "coach-sarfaraz",
    name: "Coach Sarfaraz Visual",
    role: "Founding Head Coach & Fitness Director",
    image: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&q=80&w=600", // Strong bearded athlete
    bio: "With over 12 years of hands-on physical preparation experience under his belt, Coach Sarfaraz has trained elite bodybuilders, students, and weight-loss champions in Islamabad and Larkana. He treats health as a royal duty.",
    specialties: ["Powerlifting Setup", "Advanced Fat Loss Mechanics", "Hypertrophy Program Design"],
    certifications: ["IFBB Pro Level-2 Coach Certificate", "National Academy of Sports Medicine (NASM) Specialist", "Exercise Science Diploma"],
    experience: "12+ Years Professional Coaching",
    schedule: "Gents Hour: 04:00 PM - 10:00 PM"
  },
  {
    id: "coach-imran",
    name: "Trainer Imran Khan",
    role: "Senior Muscle Building Consultant",
    image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&q=80&w=600", // Focused muscular profile
    bio: "Imran specializes in aesthetic physique transformations. He is known for pushing boundaries and instilling discipline, ensuring that every gym session is executed with high precision.",
    specialties: ["Bodybuilding Prep", "High-Intensity Interval Training", "Youth Strength Coaching"],
    certifications: ["Certified Strength and Conditioning Specialist (CSCS)", "Local Powerlifting Gold Medalist 2024"],
    experience: "7+ Years Gym Floor Experience",
    schedule: "Gents Hour: 05:00 PM - 11:30 PM"
  },
  {
    id: "trainer-sana",
    name: "Coach Sana Baloch",
    role: "Lead Female Fitness Specialist",
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&q=80&w=600", // Female professional trainer
    bio: "Sana is a dedicated coach specializing in core strength, posture correction, and tailored weight-training for women. She ensures a very supportive and motivating private workout session.",
    specialties: ["Women Muscle Toning", "Diet Strategy & Prep", "Post-Pregnancy Recovery Workouts"],
    certifications: ["REPs Level 3 Personal Trainer", "Women's Health & Vitality Certificate"],
    experience: "5+ Years Specialized Fitness Experience",
    schedule: "Ladies Private Block: 10:00 AM - 03:00 PM"
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "monthly",
    name: "Royal Standard Monthly",
    price: "2,500",
    period: "Month",
    popular: false,
    features: [
      "Access to all Premium Strength Machines",
      "Full locker space and steam access",
      "Separate hour allotment (Ladies/Gents)",
      "General Guidance by floor assistants",
      "Free ultra-high speed Wi-Fi"
    ],
    color: "rgba(255, 255, 255, 0.05)"
  },
  {
    id: "quarterly",
    name: "Royal Elite VIP",
    price: "6,500",
    period: "3 Months",
    popular: true,
    features: [
      "Access to all Premium Strength Machines",
      "Save Rs 1,000 on regular monthly renewal",
      "One-on-One Personalized Assessment Blueprint",
      "Custom Diet Plan based on Pakistani local foods",
      "Full locker space and steam access",
      "Free invite for 1 friend per month"
    ],
    color: "rgba(255, 30, 30, 0.08)"
  },
  {
    id: "yearly",
    name: "Royal Platinum Sovereign",
    price: "22,000",
    period: "Year",
    popular: false,
    features: [
      "All-year unlimited access 6 days a week",
      "Saves Rs 8,000 compared to full monthly pricing",
      "2 personal coaching priority sessions to start",
      "Monthly body scanning and composition report",
      "Free Royal Fitness Official Gym Shaker & Tee",
      "Locker block allocation premium preference"
    ],
    color: "rgba(255, 255, 255, 0.08)"
  }
];

export const PRICING_COMPARISON = {
  features: [
    { name: "All Gym Machine Access", monthly: true, quarterly: true, yearly: true },
    { name: "Ladies / Gents Separate Hours", monthly: true, quarterly: true, yearly: true },
    { name: "Lockers & Steam Area Access", monthly: true, quarterly: true, yearly: true },
    { name: "Water Refill & Wi-Fi", monthly: true, quarterly: true, yearly: true },
    { name: "Local Diet Plan Consultation", monthly: false, quarterly: true, yearly: true },
    { name: "Personalized BMI Assessment", monthly: false, quarterly: true, yearly: true },
    { name: "Year-Round Discount Safeguard", monthly: false, quarterly: false, yearly: true },
    { name: "Complimentary Royal Shaker & Tee", monthly: false, quarterly: false, yearly: true },
    { name: "Specialist Spotting priority", monthly: false, quarterly: true, yearly: true },
  ]
};

export const TRANSFORMATIONS: Transformation[] = [
  {
    id: "t1",
    memberName: "Bilal Junejo",
    achievement: "Shed 22kg and gained solid lean muscle",
    duration: "20 Weeks",
    beforeImg: "https://images.unsplash.com/photo-1505961895390-73a713dfd746?auto=format&fit=crop&q=80&w=500",
    afterImg: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=500",
    story: "I joined with severe confidence issues after college. Coach Sarfaraz calculated my calorie targets accurately using daily home meals. The heavy barbell conditioning helped me melt fat without losing size!"
  },
  {
    id: "t2",
    memberName: "Kamran Abro",
    achievement: "Gained 12kg of pure aesthetic weight",
    duration: "24 Weeks",
    beforeImg: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&q=80&w=500",
    afterImg: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=500",
    story: "As a student, I struggled with skinny-fat composition. Trainer Imran's custom mass-builder routine at Royal Gym transformed my physical presence completely."
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "Heavy Plate-Loaded Dumbbell Alley",
    category: "equipment",
    image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "g2",
    title: "High-Performance Power Rack System",
    category: "workout",
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "g3",
    title: "Vanguard Leg Press & Squat Station",
    category: "equipment",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "g4",
    title: "Separate Ladies Workout Time Cardio",
    category: "workout",
    image: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "g5",
    title: "Elite Member Transformation Focus",
    category: "transform",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "g6",
    title: "Continuous Cardio Elliptical Zone",
    category: "equipment",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=800"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "rev1",
    name: "Sarfaraz Soomro",
    role: "Local Business Owner",
    comment: "This is easily the cleanest, most professionally managed gym in Larkana. The owner values customer feedback and maintains outstanding equipment hygiene. Extremely high quality!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400",
    location: "Main Station Road, Larkana"
  },
  {
    id: "rev2",
    name: "Zoya Shaikh",
    role: "Larkana Medical College Student",
    comment: "The Ladies private hour (10 AM to 3 PM) is a lifesaver. Zero interference, completely secure, and Coach Sana works directly with you to ensure correct lifting postures. Highly recommend for women!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400",
    location: "Larkana VIP Colony"
  },
  {
    id: "rev3",
    name: "Kamran Khuhro",
    role: "Engineering Student",
    comment: "Very economical package for students. The energy here post 5:00 PM is unmatched in Larkana. You instantly get motivated seeing everyone lifting hard, no idle texting around.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400",
    location: "Sachal Colony, Larkana"
  }
];

export const FAQS: FAQ[] = [
  {
    id: "f1",
    question: "Do you have completely separate timings for ladies and gents?",
    answer: "Yes, we guarantee complete privacy. Ladies' exclusive sessions are scheduled daily from 10:00 AM to 03:00 PM, fully managed by expert female instructors with restricted entry. Gents workout routines operate daily from 04:00 PM till 11:30 PM.",
    category: "timings"
  },
  {
    id: "f2",
    question: "What is the monthly admission / subscription fee?",
    answer: "Our standard premium monthly package is only Rs. 2,500. For maximized results, we highly recommend our 3-Month Elite package for just Rs. 6,500 which includes custom diet plans and body calculations at a heavy discount.",
    category: "pricing"
  },
  {
    id: "f3",
    question: "Where is The Royal Fitness Gym located in Larkana?",
    answer: "We are situated right in the center of the city on the 3rd Floor, Junid Shopping Center J, Main Station Rd, directly opposite the Central Taxi Stand in Larkana, Sindh, Pakistan.",
    category: "general"
  },
  {
    id: "f4",
    question: "Are your nutrition and diet charts customized for local Pakistani foods?",
    answer: "Absolutely. We understand that importing avocados or wild tuna isn't practical or economical. We tailor meal prep around traditional whole grains, wheat Roti, free-range eggs, lentils, beef, chicken, seasonal fruits, and local yogurt.",
    category: "nutrition"
  },
  {
    id: "f5",
    question: "Can beginners join without previous weight training experience?",
    answer: "Yes! More than 60% of our members started as complete beginners. Our on-floor trainers are always active and present to help you with safe posture adjustments, proper rack utilization, and heavy compound lift guarding.",
    category: "general"
  }
];
