export const businessData = {
  name: "FitZone Gym",
  owner: "Rajesh Sharma",
  category: "Gym & Fitness Center",
  phone: "+91 9876543210", // Cleaned for links
  displayPhone: "+91 98765 43210",
  email: "info@fitzonegym.com",
  address: "45 Park Street, Kolkata, West Bengal 700016",
  workingHours: [
    { days: "Monday–Saturday", hours: "6:00 AM – 10:00 PM" },
    { days: "Sunday", hours: "7:00 AM – 2:00 PM" }
  ],
  about: "FitZone Gym is a modern fitness center dedicated to helping people achieve their health and fitness goals. We provide certified trainers, modern equipment, and personalized workout plans in a friendly environment.",
  services: [
    "Weight Training",
    "Cardio",
    "Personal Training",
    "Zumba Classes",
    "Yoga",
    "Nutrition Guidance"
  ],
  plans: [
    { name: "Basic", price: "999", duration: "month", features: ["Access to cardio area", "Basic weight training", "Locker facility"] },
    { name: "Standard", price: "1,499", duration: "month", features: ["Access to all areas", "Group classes included", "Zumba & Yoga", "Locker facility"], recommended: true },
    { name: "Premium", price: "2,499", duration: "month", features: ["All Standard features", "Personal Training (2x/week)", "Nutrition Guidance", "Spa access"] }
  ],
  testimonials: [
    { name: "Aman Gupta", text: "Best gym in Kolkata! The trainers are very helpful and the equipment is top-notch." },
    { name: "Priya Singh", text: "I love the Zumba classes here. Great energy and a very friendly environment." },
    { name: "Rahul Das", text: "Transformed my fitness journey with their personal training and nutrition guidance." }
  ],
  trainers: [
    { name: "Vikram Singh", specialization: "Head Coach & Weight Training", image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=500&h=500&fit=crop" },
    { name: "Neha Sharma", specialization: "Yoga & Zumba Expert", image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=500&h=500&fit=crop" },
    { name: "Aditya Roy", specialization: "Personal Trainer & Nutritionist", image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500&h=500&fit=crop" }
  ],
  gallery: [
    "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80",
    "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&q=80",
    "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80",
    "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&q=80",
    "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=800&q=80",
    "https://images.unsplash.com/photo-1576678927484-cc907957088c?w=800&q=80"
  ]
};
