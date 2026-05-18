export const products = [
  {
    id: 1,
    name: "Quantum Ultra Watch",
    price: 299.99,
    originalPrice: 399.99,
    discount: 25,
    rating: 4.8,
    reviews: 128,
    category: "Wearables",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800",
    description: "Experience the future on your wrist. The Quantum Ultra features a stunning OLED display, 7-day battery life, and advanced health tracking.",
    specifications: [
      { label: "Display", value: "1.5\" AMOLED" },
      { label: "Battery", value: "Up to 7 days" },
      { label: "Water Resistance", value: "50m" }
    ],
    isFeatured: true,
    isTrending: true
  },
  {
    id: 2,
    name: "Sonic Pro Studio Headphones",
    price: 199.99,
    originalPrice: 249.99,
    discount: 20,
    rating: 4.9,
    reviews: 342,
    category: "Audio",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800",
    description: "Immersive studio-grade sound with hybrid active noise cancellation. The Sonic Pro delivers crystal clear audio, deep rich bass, and comfort for all-day listening.",
    specifications: [
      { label: "ANC", value: "Yes (Hybrid)" },
      { label: "Battery", value: "40 hours ANC on" },
      { label: "Driver", value: "40mm Beryllium" }
    ],
    isFeatured: true,
    isTrending: false
  },
  {
    id: 3,
    name: "Aero Drone X1 Pro",
    price: 899.99,
    originalPrice: 999.99,
    discount: 10,
    rating: 4.9,
    reviews: 64,
    category: "Drones",
    image: "https://images.unsplash.com/photo-1527977966376-1c8408f9f108?auto=format&fit=crop&q=80&w=800",
    description: "Capture stunning 4K footage from the skies. The Aero Drone X1 features GPS-assisted flight, intelligent obstacle avoidance, and 30 minutes of flight time.",
    specifications: [
      { label: "Camera", value: "4K 60fps" },
      { label: "Flight Time", value: "30 mins" },
      { label: "Range", value: "5km" }
    ],
    isFeatured: false,
    isTrending: true
  },
  {
    id: 4,
    name: "Aura Smart Ambient Lamp",
    price: 89.99,
    originalPrice: 119.99,
    discount: 25,
    rating: 4.6,
    reviews: 98,
    category: "Smart Home",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=800",
    description: "Modern, gorgeous smart lighting for your workspace or bedside table. Experience seamless integration with smart assistants and 16 million colors.",
    specifications: [
      { label: "Brightness", value: "850 Lumens" },
      { label: "Color Temp", value: "2000K - 6500K" },
      { label: "Smart Home", value: "Alexa, Google Home, Apple Home" }
    ],
    isFeatured: true,
    isTrending: false
  },
  {
    id: 5,
    name: "Titan Mechanical Keyboard",
    price: 129.99,
    originalPrice: 159.99,
    discount: 18,
    rating: 4.9,
    reviews: 312,
    category: "Gaming",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&q=80&w=800",
    description: "Precision brown switches and stunning per-key RGB lighting. The Titan is built for performance and comfort, featuring a sleek, solid aluminum deck.",
    specifications: [
      { label: "Switches", value: "Mechanical Brown" },
      { label: "Backlight", value: "Per-key RGB" },
      { label: "Cable", value: "Detachable USB-C" }
    ],
    isFeatured: false,
    isTrending: true
  },
  {
    id: 6,
    name: "Vantage Expedition Backpack",
    price: 89.99,
    originalPrice: 119.99,
    discount: 25,
    rating: 4.8,
    reviews: 186,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1577733966973-d680bbee2fc2?auto=format&fit=crop&q=80&w=800",
    description: "The perfect backpack companion for modern creators. Built with premium weather-resistant nylon, multi-organizational pockets, and a dedicated 16\" laptop sleeve.",
    specifications: [
      { label: "Capacity", value: "28L" },
      { label: "Material", value: "Water-resistant Ballistic Nylon" },
      { label: "Laptop Size", value: "Up to 16\"" }
    ],
    isFeatured: false,
    isTrending: false
  },
  {
    id: 7,
    name: "Aero Curved Gaming Monitor",
    price: 449.99,
    originalPrice: 549.99,
    discount: 18,
    rating: 4.9,
    reviews: 74,
    category: "Gaming",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=800",
    description: "Immerse yourself completely in the action with our 34-inch curved WQHD display, boasting a 165Hz refresh rate and ultra-fast 1ms response time.",
    specifications: [
      { label: "Resolution", value: "3440 x 1440 WQHD" },
      { label: "Refresh Rate", value: "165Hz" },
      { label: "Panel Type", value: "VA Curved 1500R" }
    ],
    isFeatured: true,
    isTrending: true
  },
  {
    id: 8,
    name: "Aura Leather Desk Mat",
    price: 49.99,
    originalPrice: 69.99,
    discount: 28,
    rating: 4.7,
    reviews: 142,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&q=80&w=800",
    description: "Sleek, minimalist desk mat and accessories holder crafted from premium full-grain Italian leather to protect and organize your work desk.",
    specifications: [
      { label: "Material", value: "Full-Grain Italian Leather" },
      { label: "Size", value: "80cm x 40cm" },
      { label: "Color", value: "Chestnut Brown" }
    ],
    isFeatured: false,
    isTrending: false
  },
  {
    id: 9,
    name: "CineView Ultra 4K Projector",
    price: 799.99,
    originalPrice: 999.99,
    discount: 20,
    rating: 4.8,
    reviews: 53,
    category: "Smart Home",
    image: "https://images.unsplash.com/photo-1535016120720-40c646be5580?auto=format&fit=crop&q=80&w=800",
    description: "Turn your living room into a premium home cinema with 4K resolution, HDR10 compatibility, and built-in studio speakers.",
    specifications: [
      { label: "Resolution", value: "4K UHD with HDR10" },
      { label: "Brightness", value: "2500 ANSI Lumens" },
      { label: "Sound", value: "Dual 15W Speakers" }
    ],
    isFeatured: true,
    isTrending: false
  },
  {
    id: 10,
    name: "Aura SoundBar Studio",
    price: 349.99,
    originalPrice: 449.99,
    discount: 22,
    rating: 4.8,
    reviews: 112,
    category: "Audio",
    image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&q=80&w=800",
    description: "A compact yet powerful smart soundbar featuring Dolby Atmos for multi-dimensional, crystal-clear dialogue and deep bass.",
    specifications: [
      { label: "Audio Tech", value: "Dolby Atmos & DTS:X" },
      { label: "Inputs", value: "HDMI eARC, Optical, Aux" },
      { label: "Connectivity", value: "AirPlay 2, Spotify Connect" }
    ],
    isFeatured: false,
    isTrending: true
  },
  {
    id: 11,
    name: "Vector VR Headset Pro",
    price: 499.99,
    originalPrice: 599.99,
    discount: 16,
    rating: 4.9,
    reviews: 94,
    category: "Gaming",
    image: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&q=80&w=800",
    description: "Experience virtual reality at its finest with high-resolution screens, fully immersive spatial sound, and state-of-the-art hand tracking.",
    specifications: [
      { label: "Display", value: "Dual 2K OLED Screens" },
      { label: "Refresh Rate", value: "120Hz" },
      { label: "Tracking", value: "Inside-out 6 DoF" }
    ],
    isFeatured: true,
    isTrending: true
  },
  {
    id: 12,
    name: "Apex Focus Cine Lens",
    price: 649.99,
    originalPrice: 749.99,
    discount: 13,
    rating: 4.7,
    reviews: 42,
    category: "Cameras",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=800",
    description: "Premium prime camera lens designed for professional cinematographers and hybrid creators. Exquisite background bokeh and light capture.",
    specifications: [
      { label: "Focal Length", value: "50mm Prime" },
      { label: "Max Aperture", value: "f/1.2" },
      { label: "Mount Type", value: "E-Mount / RF-Mount" }
    ],
    isFeatured: false,
    isTrending: false
  },
  {
    id: 13,
    name: "Solaris Smart Titanium Ring",
    price: 199.99,
    originalPrice: 249.99,
    discount: 20,
    rating: 4.8,
    reviews: 86,
    category: "Wearables",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800",
    description: "Future biometrics contained in a sleek, lightweight aerospace-grade titanium band. Tracks sleep, heart rate, and enables secure NFC contactless payments.",
    specifications: [
      { label: "Material", value: "Aerospace Titanium" },
      { label: "Battery", value: "Up to 6 days" },
      { label: "Waterproofing", value: "IP68 (Up to 100m)" }
    ],
    isFeatured: true,
    isTrending: true
  },
  {
    id: 14,
    name: "Aura UV Smart Bottle",
    price: 59.99,
    originalPrice: 79.99,
    discount: 25,
    rating: 4.6,
    reviews: 124,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&q=80&w=800",
    description: "Insulated, double-walled stainless steel bottle that automatically purifies your water and cleans the inner bottle surface using built-in UV-C LED technology.",
    specifications: [
      { label: "Technology", value: "UV-C LED Purification" },
      { label: "Capacity", value: "650ml" },
      { label: "Battery Life", value: "Up to 1 month per charge" }
    ],
    isFeatured: false,
    isTrending: false
  },
  {
    id: 15,
    name: "Nebula Levitating Speaker",
    price: 249.99,
    originalPrice: 299.99,
    discount: 16,
    rating: 4.9,
    reviews: 43,
    category: "Audio",
    image: "https://images.unsplash.com/photo-1529336953128-a85760f58cb5?auto=format&fit=crop&q=80&w=800",
    description: "A mesmerizing levitating Bluetooth speaker that floats above a magnetic base. Projects full 360-degree high-fidelity spatial audio while putting on an ambient LED light show.",
    specifications: [
      { label: "Sound Stage", value: "360° Omnidirectional" },
      { label: "Levitation Height", value: "15mm" },
      { label: "Battery", value: "12 hours continuous play" }
    ],
    isFeatured: true,
    isTrending: true
  },
  {
    id: 16,
    name: "Helios Foldable Solar Charger",
    price: 119.99,
    originalPrice: 149.99,
    discount: 20,
    rating: 4.7,
    reviews: 67,
    category: "Smart Home",
    image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=800",
    description: "High-efficiency foldable monocrystalline solar panels with dual USB fast-charge outputs. The ultimate tech accessory for power on your outdoor hikes and camping expeditions.",
    specifications: [
      { label: "Output Power", value: "28W Fast Charge" },
      { label: "Solar Cells", value: "Monocrystalline SunPower" },
      { label: "Waterproofing", value: "Rugged IPX4" }
    ],
    isFeatured: false,
    isTrending: false
  }
];

export const categories = [
  "All", "Wearables", "Audio", "Drones", "Smart Home", "Gaming", "Accessories", "Cameras"
];
