// MarketMate AI - Comprehensive Mock Data for Sweet Crumbs Bakery, Pune

export const INITIAL_BUSINESS = {
  name: "Sweet Crumbs Bakery",
  owner: "Priya Sharma",
  email: "priya@sweetcrumbs.in",
  phone: "+91 98230 45890",
  location: "Koregaon Park & FC Road, Pune",
  category: "Bakery & Gourmet Patisserie",
  founded: "2021",
  currency: "INR",
  aiCredits: {
    total: 1000,
    used: 760,
    remaining: 240,
  },
  instagram: {
    handle: "@sweetcrumbs_pune",
    connected: true,
    avatar: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=150&auto=format&fit=crop&q=80",
    tokenHealth: "Healthy (Renews in 54 days)",
    followers: 18420,
    following: 342,
    postsCount: 168,
    isLiveDemo: true,
    lastSynced: "Just now",
  },
  brandVoice: {
    tone: "Warm, Artisanal, Celebratory, and Friendly",
    targetAudience: "Pune young professionals, families, dessert lovers & festival gift buyers",
    primaryLanguage: "Hinglish (English with cheerful Hindi/Marathi warmth)",
    keywords: ["Eggless specials", "Sourdough", "Pure Butter", "Koregaon Park", "Handcrafted Cakes", "Diwali Hampers"],
    colors: ["#6366F1", "#14B8A6", "#FB923C", "#312E81"],
    logoUrl: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=120&auto=format&fit=crop&q=80",
  },
  emailSettings: {
    senderName: "Priya from Sweet Crumbs",
    fromEmail: "orders@sweetcrumbs.in",
    replyTo: "hello@sweetcrumbs.in",
    spfStatus: "Verified",
    dkimStatus: "Active",
  },
  smsSettings: {
    senderId: "SWTCRM",
    dltTemplateId: "1707168923485721",
    registeredEntity: "Sweet Crumbs Foodcraft Pvt Ltd",
    demoMode: true,
  }
};

// 12 Library Posters with realistic gourmet bakery & Indian festival artwork
export const POSTER_TEMPLATES = [
  {
    id: "post-1",
    title: "Diwali Artisan Mawa Cake Hamper",
    category: "Festive",
    ratio: "1:1",
    dimensions: "1080x1080",
    imageUrl: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&auto=format&fit=crop&q=80",
    badge: "Diwali Special",
    headline: "Diwali Hamper Pre-Orders Open! 🪔",
    subtext: "Handcrafted Pistachio, Kesar Mawa & Belgian Truffles",
    tags: ["Diwali", "Festive", "Hampers", "Bakery"],
    bgColor: "#FFF8F0",
    accentColor: "#F59E0B"
  },
  {
    id: "post-2",
    title: "Ganesh Chaturthi Modak Cupcakes",
    category: "Festive",
    ratio: "1:1",
    dimensions: "1080x1080",
    imageUrl: "https://images.unsplash.com/photo-1587314168485-3236d6710814?w=600&auto=format&fit=crop&q=80",
    badge: "Limited Batch",
    headline: "Bappa Special Ukadiche Modak Cupcakes 🌺",
    subtext: "Steamed coconut-jaggery stuffed delight in Pune",
    tags: ["Ganesh Chaturthi", "Cupcakes", "Pune Eats"],
    bgColor: "#FEF2F2",
    accentColor: "#EF4444"
  },
  {
    id: "post-3",
    title: "Weekend Sourdough Bread Drop",
    category: "Minimal",
    ratio: "1:1",
    dimensions: "1080x1080",
    imageUrl: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop&q=80",
    badge: "Fresh Batch",
    headline: "Wild Ferment Country Sourdough 🍞",
    subtext: "Baked fresh at 6 AM at our Koregaon Park kitchen",
    tags: ["Sourdough", "Artisan", "Healthy"],
    bgColor: "#F8FAFC",
    accentColor: "#475569"
  },
  {
    id: "post-4",
    title: "Weekend Flat 20% Walk-In Flash Sale",
    category: "Bold",
    ratio: "9:16",
    dimensions: "1080x1920",
    imageUrl: "https://images.unsplash.com/photo-1557082673-e847a96d1354?w=600&auto=format&fit=crop&q=80",
    badge: "Flash Deal",
    headline: "FLAT 20% OFF This Sunday! 🥐",
    subtext: "Show this story at FC Road or KP outlet before 2 PM",
    tags: ["Story", "Discount", "FC Road"],
    bgColor: "#4F46E5",
    accentColor: "#FDE047"
  },
  {
    id: "post-5",
    title: "Eggless Belgian Dark Chocolate Truffle",
    category: "Elegant",
    ratio: "1:1",
    dimensions: "1080x1080",
    imageUrl: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&auto=format&fit=crop&q=80",
    badge: "Bestseller",
    headline: "100% Eggless 70% Dark Truffle Cake ✨",
    subtext: "Pune's favorite birthday surprise. Order 3 hrs in advance.",
    tags: ["Eggless", "Chocolate", "Birthday"],
    bgColor: "#1E1B4B",
    accentColor: "#FB7185"
  },
  {
    id: "post-6",
    title: "Bhai Dooj Sweet Gift Box",
    category: "Festive",
    ratio: "9:16",
    dimensions: "1080x1920",
    imageUrl: "https://images.unsplash.com/photo-1509722747041-616f39b57569?w=600&auto=format&fit=crop&q=80",
    badge: "Sibling Love",
    headline: "Sweet Surprises for your Brother! 🎁",
    subtext: "Curated cookie jars and brownies. Same-day delivery across Pune.",
    tags: ["Bhai Dooj", "Gifting", "Hinglish"],
    bgColor: "#FDF2F8",
    accentColor: "#EC4899"
  },
  {
    id: "post-7",
    title: "Monsoon Chai & Baked Bun Maska",
    category: "Minimal",
    ratio: "1:1",
    dimensions: "1080x1080",
    imageUrl: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&auto=format&fit=crop&q=80",
    badge: "Pune Vibe",
    headline: "Pune Rain + Hot Irani Bun Maska ☕",
    subtext: "Freshly churned white butter with warm cardamom crust",
    tags: ["Monsoon", "Bun Maska", "Pune Love"],
    bgColor: "#F1F5F9",
    accentColor: "#0284C7"
  },
  {
    id: "post-8",
    title: "Customized Wedding Cake Showcase",
    category: "Elegant",
    ratio: "1:1",
    dimensions: "1080x1080",
    imageUrl: "https://images.unsplash.com/photo-1535141192574-5d4897c13136?w=600&auto=format&fit=crop&q=80",
    badge: "Wedding Tier",
    headline: "Dream Wedding Tiers for 2026 💍",
    subtext: "Schedule your private tasting session with Chef Priya",
    tags: ["Wedding", "Tier Cake", "Pune Wedding"],
    bgColor: "#FAF5FF",
    accentColor: "#9333EA"
  },
  {
    id: "post-9",
    title: "New Strawberry Basque Cheesecake",
    category: "Bold",
    ratio: "1:1",
    dimensions: "1080x1080",
    imageUrl: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600&auto=format&fit=crop&q=80",
    badge: "Mahabaleshwar Fresh",
    headline: "Mahabaleshwar Winter Strawberry Season is Here! 🍓",
    subtext: "Caramelized burnt basque topped with organic berry compote",
    tags: ["Strawberry", "Basque", "Seasonal"],
    bgColor: "#FFF1F2",
    accentColor: "#E11D48"
  },
  {
    id: "post-10",
    title: "A4 In-Store Standee Menu",
    category: "Minimal",
    ratio: "A4",
    dimensions: "2480x3508",
    imageUrl: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop&q=80",
    badge: "Print Ready",
    headline: "Sweet Crumbs Weekend Artisan Menu",
    subtext: "Scan QR code to pay via UPI or join VIP Bakery Club",
    tags: ["Print", "Menu", "Standee"],
    bgColor: "#FFFFFF",
    accentColor: "#1E293B"
  },
  {
    id: "post-11",
    title: "Corporate Gifting Catalog Story",
    category: "Bold",
    ratio: "9:16",
    dimensions: "1080x1920",
    imageUrl: "https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?w=600&auto=format&fit=crop&q=80",
    badge: "B2B Pune",
    headline: "Gifting Hampers for Pune Tech Parks 💼",
    subtext: "Hinjewadi & Magarpatta corporate discounts on 50+ boxes",
    tags: ["Corporate", "TechParks", "Hinjewadi"],
    bgColor: "#0F172A",
    accentColor: "#38BDF8"
  },
  {
    id: "post-12",
    title: "Sunday Baking Workshop Announcement",
    category: "Festive",
    ratio: "1:1",
    dimensions: "1080x1080",
    imageUrl: "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=600&auto=format&fit=crop&q=80",
    badge: "Masterclass",
    headline: "Kids & Parents French Macaron Masterclass 🧁",
    subtext: "Limited to 12 participants at KP kitchen. Book seats on MarketMate!",
    tags: ["Workshop", "Macarons", "Pune Events"],
    bgColor: "#FFFBEB",
    accentColor: "#D97706"
  }
];

// 25 realistic posts history with rich analytics
export const MOCK_POSTS = [
  {
    id: "pst-101",
    type: "Reel",
    caption: "Watch Chef Priya crack into our fresh Pistachio Kunafa Croissant! 🥐✨ Pure butter lamination that Pune has fallen in love with. Drop a 🔥 if you need this today!",
    imageUrl: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&auto=format&fit=crop&q=80",
    postedAt: "2026-09-27T18:45:00Z",
    likes: 2480,
    comments: 194,
    saves: 840,
    shares: 412,
    reach: 34100,
    engagementRate: "11.5%",
    status: "Published",
    channel: "Instagram"
  },
  {
    id: "pst-102",
    type: "Carousel",
    caption: "Diwali 2026 Gourmet Hampers are finally LIVE! Swipe to preview the 4 luxury tiers 🪔\n\nTier 1: Royal Mawa & Saffron\nTier 2: Belgian Dark Truffles\nTier 3: Sourdough & Artisanal Jams\nTier 4: The Grand Pune Heritage Box\n\nDM 'DIWALI' or click link in bio to pre-order before October 15 for 15% Early Bird discount! 📦✨",
    imageUrl: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&auto=format&fit=crop&q=80",
    postedAt: "2026-09-25T11:00:00Z",
    likes: 1850,
    comments: 260,
    saves: 980,
    shares: 530,
    reach: 28900,
    engagementRate: "12.5%",
    status: "Published",
    channel: "Instagram"
  },
  {
    id: "pst-103",
    type: "Image",
    caption: "Fresh out of the deck oven: Country Seeded Sourdough. Crunchy crust, pillowy open crumb, fermented for 36 hours. Grab a loaf at our FC Road counter today! #PuneBakery #SourdoughIndia",
    imageUrl: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop&q=80",
    postedAt: "2026-09-24T09:15:00Z",
    likes: 920,
    comments: 48,
    saves: 210,
    shares: 64,
    reach: 12400,
    engagementRate: "9.9%",
    status: "Published",
    channel: "Instagram"
  },
  {
    id: "pst-104",
    type: "Reel",
    caption: "How we pipe 500 Ukadiche Modak cupcakes in 2 hours for Ganesh Chaturthi! 🌺🙏 Pune's sweetest tradition with an artisanal twist. Thank you for making our festival unforgettable.",
    imageUrl: "https://images.unsplash.com/photo-1587314168485-3236d6710814?w=600&auto=format&fit=crop&q=80",
    postedAt: "2026-09-20T19:30:00Z",
    likes: 4120,
    comments: 310,
    saves: 1450,
    shares: 890,
    reach: 52000,
    engagementRate: "13.0%",
    status: "Published",
    channel: "Instagram"
  },
  {
    id: "pst-105",
    type: "Carousel",
    caption: "5 reasons why real eggless cakes taste just as rich and tender as traditional bakes! Swipe to discover our secret dairy curd and cold-pressed emulsion recipes. 🍰✨ #BakingScience #EgglessCake",
    imageUrl: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&auto=format&fit=crop&q=80",
    postedAt: "2026-09-18T16:00:00Z",
    likes: 1340,
    comments: 92,
    saves: 670,
    shares: 180,
    reach: 18700,
    engagementRate: "12.2%",
    status: "Published",
    channel: "Instagram"
  },
  {
    id: "pst-106",
    type: "Image",
    caption: "Rainy Pune evenings call for Cinnamon Brioche Rolls warmed up with sweet espresso butter glaze. Available till 9 PM at KP! ☕🌧️",
    imageUrl: "https://images.unsplash.com/photo-1509722747041-616f39b57569?w=600&auto=format&fit=crop&q=80",
    postedAt: "2026-09-15T17:15:00Z",
    likes: 1110,
    comments: 73,
    saves: 340,
    shares: 95,
    reach: 14200,
    engagementRate: "11.4%",
    status: "Published",
    channel: "Instagram"
  },
  {
    id: "pst-107",
    type: "Reel",
    caption: "Satisfying Belgian Dark Chocolate Ganache pour over 3-tier celebration sponge. Tag someone whose birthday is in October! 🎂🎈",
    imageUrl: "https://images.unsplash.com/photo-1535141192574-5d4897c13136?w=600&auto=format&fit=crop&q=80",
    postedAt: "2026-09-12T13:45:00Z",
    likes: 3100,
    comments: 188,
    saves: 910,
    shares: 420,
    reach: 41000,
    engagementRate: "11.2%",
    status: "Published",
    channel: "Instagram"
  },
  {
    id: "pst-108",
    type: "Image",
    caption: "Morning dispatch ready for Hinjewadi tech parks! 65 corporate gift boxes filled with our Almond Biscotti and Salted Caramel jars. DM for corporate rates.",
    imageUrl: "https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?w=600&auto=format&fit=crop&q=80",
    postedAt: "2026-09-10T10:00:00Z",
    likes: 850,
    comments: 42,
    saves: 190,
    shares: 55,
    reach: 11300,
    engagementRate: "10.0%",
    status: "Published",
    channel: "Instagram"
  },
  {
    id: "pst-109",
    type: "Carousel",
    caption: "Meet the hands behind your cakes! Our lead baker Santosh and Chef Priya testing new sourdough combinations. Community first, always. ❤️👩‍🍳",
    imageUrl: "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=600&auto=format&fit=crop&q=80",
    postedAt: "2026-09-08T18:20:00Z",
    likes: 1980,
    comments: 145,
    saves: 380,
    shares: 110,
    reach: 22100,
    engagementRate: "11.8%",
    status: "Published",
    channel: "Instagram"
  },
  {
    id: "pst-110",
    type: "Reel",
    caption: "The sound of that sourdough crackle! 🔊 Turn the volume up. No additives, no commercial yeast, 100% natural starter nurtured since 2021 in Pune.",
    imageUrl: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop&q=80",
    postedAt: "2026-09-05T08:30:00Z",
    likes: 3800,
    comments: 215,
    saves: 1120,
    shares: 610,
    reach: 48000,
    engagementRate: "11.9%",
    status: "Published",
    channel: "Instagram"
  },
  // Additional posts to reach 25 items
  ...Array.from({ length: 15 }).map((_, i) => ({
    id: `pst-11${i + 1}`,
    type: i % 3 === 0 ? "Reel" : i % 3 === 1 ? "Carousel" : "Image",
    caption: `Artisanal baking diary #${i + 11}: Handcrafted treats at Sweet Crumbs Bakery Pune. Fresh batch every single morning!`,
    imageUrl: POSTER_TEMPLATES[i % POSTER_TEMPLATES.length].imageUrl,
    postedAt: new Date(Date.now() - (i + 12) * 86400000 * 3.5).toISOString(),
    likes: 650 + (i * 115) % 1800,
    comments: 30 + (i * 12) % 150,
    saves: 110 + (i * 35) % 450,
    shares: 40 + (i * 18) % 200,
    reach: 8900 + (i * 1400) % 25000,
    engagementRate: `${(7.5 + (i * 0.4) % 4).toFixed(1)}%`,
    status: "Published",
    channel: "Instagram"
  }))
];

// 10 Scheduled Posts for Calendar and Reminders
export const INITIAL_SCHEDULED_POSTS = [
  {
    id: "sched-1",
    title: "Diwali Early Bird Reminder",
    caption: "Only 4 days left for 15% Early Bird discount on our Royal Mawa Diwali Hampers! 🪔 Pune lovers, order via link in bio.",
    posterId: "post-1",
    imageUrl: POSTER_TEMPLATES[0].imageUrl,
    scheduledFor: "2026-09-30T19:00:00", // Tomorrow 7 PM
    mode: "Auto-publish to Instagram",
    reminderTime: "at time",
    reminderChannels: ["in-app", "browser notification"],
    status: "Scheduled",
    channel: "Instagram",
    bestTimeRecommended: true
  },
  {
    id: "sched-2",
    title: "Wednesday Sourdough Bake Drop",
    caption: "Midweek sourdough restock! Fermented for 40 hours. Pickup at Koregaon Park outlet. 🍞",
    posterId: "post-3",
    imageUrl: POSTER_TEMPLATES[2].imageUrl,
    scheduledFor: "2026-10-01T09:30:00",
    mode: "Remind me to post",
    reminderTime: "30 min before",
    reminderChannels: ["in-app", "email"],
    status: "Scheduled",
    channel: "Instagram",
    bestTimeRecommended: false
  },
  {
    id: "sched-3",
    title: "FC Road Student Special 10% Discount",
    caption: "Calling all Fergusson & BMCC college foodies! Show student ID for 10% off on all brownies & milkshakes. 🎓🥤",
    posterId: "post-4",
    imageUrl: POSTER_TEMPLATES[3].imageUrl,
    scheduledFor: "2026-10-02T16:00:00",
    mode: "Auto-publish to Instagram",
    reminderTime: "1 hour before",
    reminderChannels: ["in-app"],
    status: "Scheduled",
    channel: "Instagram",
    bestTimeRecommended: true
  },
  {
    id: "sched-4",
    title: "Weekend Cake Tasting Invite",
    caption: "Getting married this winter? Book your private tier-cake tasting session with Chef Priya. Dates filling fast! 💍🍰",
    posterId: "post-8",
    imageUrl: POSTER_TEMPLATES[7].imageUrl,
    scheduledFor: "2026-10-03T18:00:00",
    mode: "Remind me to post",
    reminderTime: "1 day before",
    reminderChannels: ["in-app", "email", "browser notification"],
    status: "Draft",
    channel: "Instagram",
    bestTimeRecommended: false
  },
  {
    id: "sched-5",
    title: "Sunday Special Pistachio Kunafa Reel",
    caption: "The crunch is unbelievable! Pune's first authentic Pistachio Kunafa Brioche buns are ready. 🔥",
    posterId: "post-9",
    imageUrl: POSTER_TEMPLATES[8].imageUrl,
    scheduledFor: "2026-10-04T11:00:00",
    mode: "Auto-publish to Instagram",
    reminderTime: "at time",
    reminderChannels: ["in-app", "browser notification"],
    status: "Scheduled",
    channel: "Instagram",
    bestTimeRecommended: true
  },
  {
    id: "sched-6",
    title: "Bhai Dooj Hamper Sneak Peek",
    caption: "Because your sister deserves more than just ordinary sweets. Handcrafted artisan cookie jars & brownies. 🎁✨",
    posterId: "post-6",
    imageUrl: POSTER_TEMPLATES[5].imageUrl,
    scheduledFor: "2026-10-06T19:30:00",
    mode: "Auto-publish to Instagram",
    reminderTime: "30 min before",
    reminderChannels: ["in-app"],
    status: "Scheduled",
    channel: "Instagram",
    bestTimeRecommended: true
  },
  {
    id: "sched-7",
    title: "Behind The Scenes: Pure Ghee & Mawa Sourcing",
    caption: "We travel to Indapur weekly to source traditional Gir cow A2 ghee for our festival batches. Quality is non-negotiable. 🥛🌾",
    posterId: "post-12",
    imageUrl: POSTER_TEMPLATES[11].imageUrl,
    scheduledFor: "2026-10-08T15:00:00",
    mode: "Remind me to post",
    reminderTime: "1 hour before",
    reminderChannels: ["in-app"],
    status: "Scheduled",
    channel: "Instagram",
    bestTimeRecommended: false
  },
  {
    id: "sched-8",
    title: "Corporate Gifting Catalog Release",
    caption: "Hinjewadi HRs & founders: Custom branded Diwali sweet boxes for your teams. Bulk order booking closes Oct 20! 💼📦",
    posterId: "post-11",
    imageUrl: POSTER_TEMPLATES[10].imageUrl,
    scheduledFor: "2026-10-10T10:00:00",
    mode: "Auto-publish to Instagram",
    reminderTime: "at time",
    reminderChannels: ["in-app", "email"],
    status: "Draft",
    channel: "Instagram",
    bestTimeRecommended: false
  },
  {
    id: "sched-9",
    title: "Belgian Truffle Masterclass Promo",
    caption: "Spend your Sunday learning to temper dark chocolate like a French chocolatier. 🍫 12 seats only.",
    posterId: "post-5",
    imageUrl: POSTER_TEMPLATES[4].imageUrl,
    scheduledFor: "2026-10-12T17:00:00",
    mode: "Remind me to post",
    reminderTime: "1 day before",
    reminderChannels: ["in-app"],
    status: "Reminder sent",
    channel: "Instagram",
    bestTimeRecommended: true
  },
  {
    id: "sched-10",
    title: "Festive Pre-Order Final Call",
    caption: "48 hours before Diwali deliveries commence! Pre-order slots nearly 90% booked across Pune. Don't miss out! 🪔✨",
    posterId: "post-1",
    imageUrl: POSTER_TEMPLATES[0].imageUrl,
    scheduledFor: "2026-10-15T19:00:00",
    mode: "Auto-publish to Instagram",
    reminderTime: "at time",
    reminderChannels: ["in-app", "browser notification"],
    status: "Scheduled",
    channel: "Instagram",
    bestTimeRecommended: true
  }
];

// 40 Realistic Indian Contacts in Pune for CRM & Bulk Messaging
export const INITIAL_CONTACTS = [
  { id: "c-1", name: "Aarav Deshmukh", phone: "+91 98220 11452", email: "aarav.deshmukh@gmail.com", city: "Pune", locality: "Koregaon Park", tags: ["VIP", "Sourdough Lover"], consent: { email: true, sms: true }, consentSms: true, consentEmail: true, lastPurchase: "2026-09-24", orderValue: 2400, totalOrders: 14, lifetimeValue: 8400 },
  { id: "c-2", name: "Ananya Kulkarni", phone: "+91 94230 88721", email: "ananya.kulkarni@infosys.com", city: "Pune", locality: "Hinjewadi", tags: ["Corporate", "Diwali Buyer"], consent: { email: true, sms: true }, consentSms: true, consentEmail: true, lastPurchase: "2026-09-18", orderValue: 6800, totalOrders: 8, lifetimeValue: 24500 },
  { id: "c-3", name: "Rohan Joshi", phone: "+91 98811 44320", email: "rohan.j@techmahindra.com", city: "Pune", locality: "FC Road", tags: ["Regular", "Student"], consent: { email: true, sms: false }, consentSms: false, consentEmail: true, lastPurchase: "2026-08-15", orderValue: 650, totalOrders: 6, lifetimeValue: 3200 },
  { id: "c-4", name: "Pooja Patil", phone: "+91 97654 32189", email: "pooja.patil@outlook.com", city: "Pune", locality: "Kothrud", tags: ["VIP", "Eggless"], consent: { email: true, sms: true }, consentSms: true, consentEmail: true, lastPurchase: "2026-09-25", orderValue: 3200, totalOrders: 21, lifetimeValue: 19800 },
  { id: "c-5", name: "Vikram Shinde", phone: "+91 98901 77654", email: "vikram.shinde@tcs.com", city: "Pune", locality: "Viman Nagar", tags: ["Corporate"], consent: { email: false, sms: true }, consentSms: true, consentEmail: false, lastPurchase: "2026-07-20", orderValue: 4500, totalOrders: 5, lifetimeValue: 14200 },
  { id: "c-6", name: "Sneha Gokhale", phone: "+91 99224 55678", email: "sneha.gokhale@gmail.com", city: "Pune", locality: "Aundh", tags: ["Wedding Cake", "VIP"], consent: { email: true, sms: true }, consentSms: true, consentEmail: true, lastPurchase: "2026-09-10", orderValue: 12500, totalOrders: 4, lifetimeValue: 32000 },
  { id: "c-7", name: "Aditya Mehta", phone: "+91 98233 44556", email: "aditya.mehta@wipro.com", city: "Pune", locality: "Kalyani Nagar", tags: ["Weekend Shopper"], consent: { email: true, sms: true }, consentSms: true, consentEmail: true, lastPurchase: "2026-09-22", orderValue: 1100, totalOrders: 9, lifetimeValue: 6700 },
  { id: "c-8", name: "Tanvi Godbole", phone: "+91 96570 12345", email: "tanvi.godbole@yahoo.com", city: "Pune", locality: "Prabhat Road", tags: ["Regular", "Festive"], consent: { email: true, sms: true }, consentSms: true, consentEmail: true, lastPurchase: "2026-08-30", orderValue: 950, totalOrders: 11, lifetimeValue: 9100 },
  { id: "c-9", name: "Kunal Agarwal", phone: "+91 98908 65432", email: "kunal.ag@cognizant.com", city: "Pune", locality: "Baner", tags: ["Corporate", "VIP"], consent: { email: true, sms: false }, consentSms: false, consentEmail: true, lastPurchase: "2026-06-12", orderValue: 5200, totalOrders: 7, lifetimeValue: 18500 },
  { id: "c-10", name: "Meera Ranade", phone: "+91 94220 99887", email: "meera.ranade@gmail.com", city: "Pune", locality: "Deccan", tags: ["Regular", "Eggless"], consent: { email: true, sms: true }, consentSms: true, consentEmail: true, lastPurchase: "2026-09-02", orderValue: 850, totalOrders: 16, lifetimeValue: 11400 },
  { id: "c-11", name: "Rahul Chitnis", phone: "+91 98225 67890", email: "rahul.chitnis@accenture.com", city: "Pune", locality: "Magarpatta", tags: ["Corporate"], consent: { email: true, sms: true }, consentSms: true, consentEmail: true, lastPurchase: "2026-07-05", orderValue: 3100, totalOrders: 3, lifetimeValue: 8900 },
  { id: "c-12", name: "Isha Phadke", phone: "+91 97640 23456", email: "isha.phadke@gmail.com", city: "Pune", locality: "Model Colony", tags: ["Sourdough Lover"], consent: { email: false, sms: true }, consentSms: true, consentEmail: false, lastPurchase: "2026-09-14", orderValue: 920, totalOrders: 12, lifetimeValue: 7200 },
  { id: "c-13", name: "Nikhil Kulkarni", phone: "+91 98810 56789", email: "nikhil.k@rediffmail.com", city: "Pune", locality: "Bavdhan", tags: ["Festive"], consent: { email: true, sms: true }, consentSms: true, consentEmail: true, lastPurchase: "2026-08-01", orderValue: 1400, totalOrders: 5, lifetimeValue: 4600 },
  { id: "c-14", name: "Gauri Sathe", phone: "+91 99230 45678", email: "gauri.sathe@gmail.com", city: "Pune", locality: "Koregaon Park", tags: ["VIP", "Weekend Shopper"], consent: { email: true, sms: true }, consentSms: true, consentEmail: true, lastPurchase: "2026-09-26", orderValue: 2100, totalOrders: 18, lifetimeValue: 15300 },
  { id: "c-15", name: "Amitabh Sen", phone: "+91 98231 23450", email: "amitabh.sen@barclays.com", city: "Pune", locality: "EON Kharadi", tags: ["Corporate", "Diwali Buyer"], consent: { email: true, sms: true }, consentSms: true, consentEmail: true, lastPurchase: "2026-09-19", orderValue: 8500, totalOrders: 4, lifetimeValue: 27000 },
  // Generate 27 more diverse contacts (Total: 42 contacts)
  ...Array.from({ length: 27 }).map((_, i) => {
    const firstNames = ["Divya", "Siddharth", "Pallavi", "Nilesh", "Shruti", "Sandeep", "Natasha", "Sachin", "Radhika", "Ganesh", "Kavita", "Sameer", "Deepa", "Mohit", "Ashwini"];
    const lastNames = ["Jadhav", "Bhave", "Tambe", "Mundada", "Pawar", "Bapat", "Gore", "Sahasrabuddhe", "Kapadia", "Shah", "Bhide", "Apte", "Kadam", "Kasture", "Bhosale"];
    const localities = ["Koregaon Park", "Kothrud", "FC Road", "Viman Nagar", "Baner", "Aundh", "Hinjewadi", "Kalyani Nagar", "Bhandarkar Road", "Camp"];
    const cities = ["Pune", "Pune", "Pune", "Pune", i % 5 === 0 ? "Mumbai" : "Pune"];
    const fn = firstNames[i % firstNames.length];
    const ln = lastNames[(i + 3) % lastNames.length];
    const smsConsent = i % 6 !== 0; // ~83% consented
    const emailConsent = i % 5 !== 0; // ~80% consented
    const daysAgo = (i * 7) % 120; // 0 to 119 days ago
    const lastDate = daysAgo === 119 && i % 2 === 0 ? null : new Date(Date.now() - daysAgo * 86400000).toISOString().split('T')[0];
    const baseVal = 700 + (i * 450) % 7500;

    return {
      id: `c-${i + 16}`,
      name: `${fn} ${ln}`,
      phone: `+91 98${(200 + i * 7).toString().padStart(3, '0')} ${(10000 + i * 291).toString().slice(0, 5)}`,
      email: `${fn.toLowerCase()}.${ln.toLowerCase()}@${i % 3 === 0 ? "gmail.com" : i % 3 === 1 ? "corpmail.in" : "yahoo.co.in"}`,
      city: cities[i % cities.length],
      locality: localities[i % localities.length],
      tags: [
        i % 2 === 0 ? "VIP" : "Regular",
        i % 3 === 0 ? "Diwali Buyer" : i % 4 === 0 ? "Corporate" : "Sourdough Lover"
      ],
      consent: { email: emailConsent, sms: smsConsent },
      consentSms: smsConsent,
      consentEmail: emailConsent,
      lastPurchase: lastDate,
      orderValue: baseVal,
      totalOrders: 1 + (i * 2) % 12,
      lifetimeValue: baseVal + 1500 + (i * 850) % 12000
    };
  })
];

// 6 Detailed Campaigns (Email & SMS) in various statuses
export const INITIAL_CAMPAIGNS = [
  {
    id: "cmp-01",
    name: "Diwali 2026 Early Bird Hamper Blast",
    channel: "Email",
    status: "Completed",
    subject: "Namaste {{name}}! 🪔 15% Early Bird on Sweet Crumbs Festive Hampers",
    previewText: "Pure Ghee Mawa, Belgian Dark Truffles & Pune's finest gift boxes inside...",
    scheduledAt: "2026-09-22T10:00:00Z",
    sentAt: "2026-09-22T10:00:00Z",
    totalRecipients: 1250,
    stats: {
      sent: 1250,
      delivered: 1238,
      opened: 792,
      clicked: 345,
      failed: 12
    },
    cost: "₹625",
    tags: ["Diwali", "Hampers", "Pune VIPs"],
    recipientsSample: [
      { name: "Aarav Deshmukh", email: "aarav.deshmukh@gmail.com", status: "Clicked", time: "10:04 AM" },
      { name: "Ananya Kulkarni", email: "ananya.kulkarni@infosys.com", status: "Clicked", time: "10:12 AM" },
      { name: "Pooja Patil", email: "pooja.patil@outlook.com", status: "Delivered", time: "10:01 AM" },
      { name: "Gauri Sathe", email: "gauri.sathe@gmail.com", status: "Opened", time: "10:28 AM" },
      { name: "Sneha Gokhale", email: "sneha.gokhale@gmail.com", status: "Clicked", time: "11:05 AM" }
    ]
  },
  {
    id: "cmp-02",
    name: "FC Road Walk-in 20% Flash Coupon",
    channel: "SMS",
    status: "Completed",
    messageBody: "Hi {{name}}! Flash Treat 🥐 Show this SMS at Sweet Crumbs FC Road today for flat 20% off all pastries & coffee till 6 PM. Code: PUNE20. T&C apply. Opt-out: bit.ly/unsub",
    scheduledAt: "2026-09-26T11:30:00Z",
    sentAt: "2026-09-26T11:30:00Z",
    totalRecipients: 890,
    stats: {
      sent: 890,
      delivered: 874,
      opened: 0, // SMS doesn't track open
      clicked: 218,
      failed: 16
    },
    cost: "₹178 (DLT 1 credit/sms)",
    tags: ["SMS Flash", "FC Road", "Footfall"],
    recipientsSample: [
      { name: "Rohan Joshi", phone: "+91 98811 44320", status: "Delivered", time: "11:31 AM" },
      { name: "Vikram Shinde", phone: "+91 98901 77654", status: "Delivered", time: "11:32 AM" },
      { name: "Aditya Mehta", phone: "+91 98233 44556", status: "Delivered", time: "11:32 AM" },
      { name: "Meera Ranade", phone: "+91 94220 99887", status: "Failed", time: "11:33 AM", error: "DND active" }
    ]
  },
  {
    id: "cmp-03",
    name: "Hinjewadi & Magarpatta Corporate Catalog Dispatch",
    channel: "Email",
    status: "In Progress",
    subject: "Sweeten Your Team's Diwali: Corporate Gift Hampers from Sweet Crumbs",
    previewText: "Custom logos, tax invoice, and doorstep delivery across Pune tech campuses...",
    scheduledAt: "2026-09-28T14:00:00Z",
    sentAt: "2026-09-28T14:00:00Z",
    totalRecipients: 420,
    stats: {
      sent: 420,
      delivered: 395,
      opened: 184,
      clicked: 76,
      failed: 5
    },
    cost: "₹210",
    tags: ["B2B", "Corporate", "IT Parks"],
    recipientsSample: [
      { name: "Ananya Kulkarni", email: "ananya.kulkarni@infosys.com", status: "Opened", time: "2:15 PM" },
      { name: "Kunal Agarwal", email: "kunal.ag@cognizant.com", status: "Clicked", time: "2:40 PM" },
      { name: "Amitabh Sen", email: "amitabh.sen@barclays.com", status: "Opened", time: "3:02 PM" },
      { name: "Rahul Chitnis", email: "rahul.chitnis@accenture.com", status: "Delivered", time: "2:01 PM" }
    ]
  },
  {
    id: "cmp-04",
    name: "Weekend Fresh Sourdough VIP Drop Alert",
    channel: "SMS",
    status: "Scheduled",
    messageBody: "Namaste {{name}}! Country Sourdough fresh out of our deck oven in Koregaon Park. Reserve your loaf before 4 PM today: sweetcrumbs.in/sourdough - Chef Priya",
    scheduledAt: "2026-10-03T08:00:00Z",
    totalRecipients: 340,
    stats: {
      sent: 0,
      delivered: 0,
      opened: 0,
      clicked: 0,
      failed: 0
    },
    cost: "₹68",
    tags: ["Sourdough", "Weekend", "VIP"],
    recipientsSample: []
  },
  {
    id: "cmp-05",
    name: "Bhai Dooj Gifting Reminders to Sibling Club",
    channel: "Email",
    status: "Draft",
    subject: "Surprise your sibling with Pune's favorite artisanal dessert box 🎁",
    previewText: "Pre-order now to schedule delivery right on Bhai Dooj morning...",
    scheduledAt: "2026-10-07T12:00:00Z",
    totalRecipients: 650,
    stats: {
      sent: 0,
      delivered: 0,
      opened: 0,
      clicked: 0,
      failed: 0
    },
    cost: "₹325",
    tags: ["Bhai Dooj", "Draft"],
    recipientsSample: []
  },
  {
    id: "cmp-06",
    name: "Ganesh Chaturthi Festive Feedback & Thank You SMS",
    channel: "SMS",
    status: "Completed",
    messageBody: "Thank you {{name}} for celebrating Ganeshotsav with Sweet Crumbs! How were the Modak Cupcakes? Rate us on Google: g.page/sweetcrumbs-pune. Ganpati Bappa Morya! 🙏",
    scheduledAt: "2026-09-17T15:00:00Z",
    sentAt: "2026-09-17T15:00:00Z",
    totalRecipients: 780,
    stats: {
      sent: 780,
      delivered: 771,
      opened: 0,
      clicked: 312,
      failed: 9
    },
    cost: "₹156",
    tags: ["Feedback", "Festival", "Retention"],
    recipientsSample: [
      { name: "Pooja Patil", phone: "+91 97654 32189", status: "Delivered", time: "3:02 PM" },
      { name: "Meera Ranade", phone: "+91 94220 99887", status: "Delivered", time: "3:03 PM" },
      { name: "Sneha Gokhale", phone: "+91 99224 55678", status: "Delivered", time: "3:05 PM" }
    ]
  }
];

// 90 Days of Instagram Metrics with growth trend, weekend spikes, and viral posts
export const generate90DaysInstagramMetrics = () => {
  const data = [];
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - 90);

  let currentFollowers = 14200;

  for (let i = 0; i < 90; i++) {
    const d = new Date(startDate);
    d.setDate(startDate.getDate() + i);

    const isWeekend = d.getDay() === 0 || d.getDay() === 6;
    const isGaneshFest = i >= 45 && i <= 55; // viral festive spike
    const isDiwaliKickoff = i >= 80; // recent hamper buzz

    // Follower daily net growth
    let followerGain = 20 + Math.floor(Math.random() * 25);
    if (isWeekend) followerGain += 35;
    if (isGaneshFest) followerGain += 110; // viral Modak reel
    if (isDiwaliKickoff) followerGain += 85;

    currentFollowers += followerGain;

    // Reach
    let dailyReach = 4500 + Math.floor(Math.random() * 3200);
    if (isWeekend) dailyReach = Math.floor(dailyReach * 1.85);
    if (isGaneshFest) dailyReach = Math.floor(dailyReach * 3.4); // viral 48k+
    if (isDiwaliKickoff) dailyReach = Math.floor(dailyReach * 2.2);

    // Engagement
    let engagementRate = 6.2 + Math.sin(i / 5) * 1.5 + (isWeekend ? 1.8 : 0);
    if (isGaneshFest) engagementRate = 12.8;

    data.push({
      date: d.toISOString().split('T')[0],
      formattedDate: d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }),
      dayOfWeek: d.toLocaleDateString('en-IN', { weekday: 'short' }),
      followers: currentFollowers,
      reach: dailyReach,
      impressions: Math.floor(dailyReach * 1.42),
      engagementRate: parseFloat(engagementRate.toFixed(2)),
      likes: Math.floor(dailyReach * 0.08),
      saves: Math.floor(dailyReach * 0.024),
      shares: Math.floor(dailyReach * 0.015),
      comments: Math.floor(dailyReach * 0.007)
    });
  }

  return data;
};

// Best Day & Hour Heatmap data (7 days x 6 time blocks)
export const BEST_POSTING_HEATMAP = [
  { day: "Mon", slots: [12, 28, 45, 62, 54, 30] },
  { day: "Tue", slots: [15, 32, 52, 68, 59, 35] },
  { day: "Wed", slots: [18, 38, 65, 78, 68, 40] },
  { day: "Thu", slots: [20, 42, 70, 82, 74, 48] },
  { day: "Fri", slots: [25, 55, 80, 96, 92, 65] }, // High Friday evening
  { day: "Sat", slots: [40, 68, 88, 100, 98, 75] }, // Best time: Sat 7 PM (100 score)
  { day: "Sun", slots: [35, 75, 92, 95, 85, 60] }
];

export const TIME_BLOCK_LABELS = ["8 AM - 11 AM", "11 AM - 2 PM", "2 PM - 5 PM", "5 PM - 8 PM", "8 PM - 10 PM", "10 PM - 12 AM"];

// Pre-built AI Content prompts and templates for Indian SMEs
export const AI_SUGGESTIONS_PRESETS = [
  {
    topic: "Diwali Luxury Hamper Pre-orders with Early Bird Discount",
    contentType: "Instagram caption",
    tone: "Warm & Celebratory",
    language: "Hinglish",
    variations: [
      {
        id: "var-1",
        title: "Emotional & Festive Storyteller",
        text: "Kahi mawa cake, kahi Belgian chocolate truffles — Diwali is simply incomplete without something truly handmade with love! 🪔✨\n\nSweet Crumbs brings you Pune's most cherished festive hampers, handcrafted with 100% pure Indapur cow ghee and roasted nuts. Early bird bookings are officially OPEN with flat 15% OFF till Oct 15.\n\nPre-order your Diwali cheer via link in bio or drop by our FC Road & Koregaon Park stores! ❤️ #DiwaliPune #HandcraftedMawa #PuneBakery #SweetCrumbs",
        hashtags: "#DiwaliPune #HandcraftedMawa #PuneBakery #SweetCrumbs #PuneDesserts #DiwaliGifting",
        estimatedEngagement: "High (11.8%)"
      },
      {
        id: "var-2",
        title: "Punchy & Urgency-Driven",
        text: "LAST 50 HAMPERS at Early Bird pricing! 📦⚡ Don't settle for mass-produced mithai this year. Treat your family & corporate partners to artisanal Pistachio Kunafa, Saffron Mawa cake, and dark chocolate florentines.\n\nDM 'HAMPERS' for the PDF catalog or WhatsApp us on +91 98230 45890. Delivery across Pune & PCMC! 🪔",
        hashtags: "#DiwaliHamper #PuneEats #CorporateGiftsPune #FestivalOfLights #PuneFoodBlogger",
        estimatedEngagement: "Very High (13.2%)"
      },
      {
        id: "var-3",
        title: "Warm Gujarati/Marathi Hinglish Blend",
        text: "Diwali aavi gayi, and our ovens are baking 24/7! 🌺 Traditional festival aromas with modern bakery elegance. Our Grand Pune Heritage Box contains 6 artisan delights loved across generations.\n\nBox includes custom handwritten Diwali greeting cards! 💌 Order today and relax while we handle timely doorstep delivery. #KoregaonPark #PuneFoodies #MawaCake",
        hashtags: "#PuneFestivals #BakingInPune #DiwaliMithai #SweetCrumbsPune #PuneHomeDelivered",
        estimatedEngagement: "Solid (10.4%)"
      }
    ]
  },
  {
    topic: "Weekend Sourdough Bread Drop at Koregaon Park",
    contentType: "SMS",
    tone: "Artisanal & Friendly",
    language: "English",
    variations: [
      {
        id: "var-sms-1",
        title: "Crisp SMS with link",
        text: "Namaste {{name}}! Country Sourdough fresh out of our deck oven at Sweet Crumbs KP. 100% natural starter. Reserve your warm loaf: sweetcrumbs.in/sd - Chef Priya",
        charCount: 154,
        segments: 1
      },
      {
        id: "var-sms-2",
        title: "Flash Offer SMS",
        text: "Weekend bake alert {{name}}! Pair our artisan Sourdough with complimentary garlic-herb butter on orders above Rs.450 today at FC Road & KP. Code: CRUMBHERB",
        charCount: 158,
        segments: 1
      },
      {
        id: "var-sms-3",
        title: "Breakfast reminder",
        text: "Good morning {{name}}! Treat your Sunday breakfast to 36-hr fermented sourdough bread and fresh brioche. Walk-ins open from 8 AM. Sweet Crumbs Bakery Pune",
        charCount: 156,
        segments: 1
      }
    ]
  }
];
