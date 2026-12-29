// Edit text, numbers, links and image names here. No need to touch index.html.
const SITE_CONFIG = {
  brand: "Choo-Choo-Rros",
  subtitle: "Bite-Size Churros & Dips",
  tagline: "Delicious Connections",
  intro: "Affordable, freshly fried bite-sized churros delivered straight to UMS residential colleges.",
  course: "UW00302 Entrepreneurship, Universiti Malaysia Sabah. Lecturer: Dr. Adeline Tam Lin Ying.",
  images: {
    logo: "logo0.png", product: "product0.jpeg", goecommerce: "goecommerce.png",
    promo: "promoEvidence.jpeg", poster: "posterPromo.jpeg", profile: "VideoReelsCover.jpeg",
    sell: "sellEvidence.jpeg", testimony: "testimony.jpeg"
  },
  about: {
    ownership: "Equal partnership owned and managed by 8 UMS students.",
    vision: "To be the top student-run dessert brand for quality bite-size churros and direct dormitory delivery across UMS residential colleges.",
    mission: "Serve freshly fried, crispy-outside and soft-inside bite-size churros with matcha, chocolate, and white chocolate dipping sauces at RM6.50 per pack, satisfying late-night sweet cravings with fast campus delivery.",
    objectives: [
      ["Sales target", "Achieve RM1,000 in gross sales (154 packs at RM6.50 each) by end of semester."],
      ["Brand awareness", "Reach 150 followers across all social media platforms by end of semester."]
    ],
    team: [
      ["Nurul Natasha Binti Rahman", "BI25110459", "General Manager"],
      ["Tsaqif Naufal Bin Abd Rashid", "BI25110510", "Finance & Admin Manager"],
      ["Siti Qhainur Akma Binti Syed", "BI25110211", "Marketing Manager"],
      ["Navaniyaa A/P Balan", "BI25110012", "Marketing Executive"],
      ["Daniela Nadya Binti Elly Mohamad Kimley", "BI25110450", "Operations Manager"],
      ["Verity Veritinus", "BI25110212", "Production Executive"],
      ["Shafie Bin Yahil", "BI25110243", "Logistics Executive"],
      ["Muhammad Isyraf Bin Ismail", "BI25110132", "Logistics Executive"]
    ]
  },
  products: {
    description: "Up to 20 bite-sized churros per pack, crispy outside and soft inside, paired with customizable dipping sauces.",
    price: "RM6.50 per pack (starting from RM5.00)",
    flavours: [["Chocolate", "#5a2f1c"], ["White Chocolate", "#f3e6bd"], ["Matcha", "#6d9440"]],
    usp: [
      ["Feature", "Bite-sized and shareable", "Easy to eat while studying or share with roommates."],
      ["Advantage", "3 mix-and-match dips", "Choose the flavour that suits your craving."],
      ["Benefit", "Student price, dorm delivery", "A sweet treat without leaving your college."]
    ],
    ordering: "Digital pre-orders via WhatsApp or Google Forms.",
    payment: "DuitNow QR or Cash on Delivery (COD)."
  },
  marketing: {
    links: [
      ["Instagram", "https://www.instagram.com/choochoorross/"],
      ["TikTok", "https://www.tiktok.com/@choochoorross"],
      ["Facebook", "https://www.facebook.com/share/1Bs8GraPnM/?mibextid=wwXIfr"]
    ],
    videoUrl: "https://www.tiktok.com/@choochoorross/video/7717217818466372872",
    videoId: "7717217818466372872",
    // Columns: FB, IG, TT, Total. Use null where there is no per-platform figure.
    platformStats: [
      ["Followers",3,11,247,261],
      ["Likes",null,null,null,651],
      ["Shares",null,null,null,103],
      ["Comments",null,null,null,33],
      ["Saves",null,null,null,27],
      ["Mentions",null,null,null,2],
      ["Views",null,null,null,"2,400"],
      ["Total engagements (excludes followers and views)",null,null,null,816]
    ],
    // Columns: FB, IG, TT. Use null for an empty week. Totals are calculated for you.
    // Columns: FB, IG, TT. Use null for an empty week. Totals are calculated for you.
    weeklyPosts: [[1,5,6],[1,5,6],[1,5,6],[1,5,6],[0,4,6]],
    facts: [
      ["Posting schedule", "Monday and Tuesday at 8:00 PM, prime late-night study and snack scrolling hours, with reminder stories on order cutoff days."],
      ["Promotions per week", "2 main feed posts or reels and 3–4 story updates (5–6 touchpoints)."],
      ["Offline marketing", "None (100% digital campus marketing)."]
    ]
  },
  achievements: {
    metrics: [
      ["Gross sales", "RM448", "Target RM1,000", 44.8],
      ["Packs sold", "64", "Target 154", 41.6],
      ["Followers", "261", "Target 150. TikTok 247, Instagram 11, Facebook 3", 174]
    ],
    engagementNote: "From the team’s Excel tracking sheet: 35 posts over 60 days.",
    engagement: [["816", "Total engagements"], ["8.933%", "Engagement rate by post (ERP)"], ["5.211%", "Daily engagement rate (DER)"], ["2,400", "Views"]],
    breakdown: "651 likes, 103 shares, 33 comments, 27 saves, 2 mentions"
  },
  financials: {
    summary: [
      ["Start-up capital", "RM350.00", "RM43.75 × 8 partners"],
      ["Revenue (cash in)", "RM448.00", "64 packs"],
      ["Estimated costs (cash out)", "RM297.60", "64 × about RM4.65 average unit cost"],
      ["Net profit", "RM150.40", "Revenue less estimated costs"],
      ["Profit per partner", "RM18.80", "8 equal partners"]
    ],
    overhead: "RM18.00 indirect overhead per batch",
    breakEven: [["Chocolate", "RM4.65", "RM1.85", "10"], ["White Chocolate", "RM4.97", "RM1.53", "12"], ["Matcha", "RM4.33", "RM2.17", "9"]]
  },
  future: {
    problems: [
      ["Late-night delivery delays during peak dorm order hours.", "Grouped orders into fixed dispatch time slots per residential college."],
      ["Churros losing crispiness during transit.", "Fried batches closer to dispatch time and kept dipping sauces in separate containers."]
    ],
    backups: [["Mini pancakes or waffles", "Faster cooking"], ["Fried mantou or banana fritters", "Local favourites"], ["No-cook snack cups", "Zero kitchen dependency"]],
    suggestions: ["Introduce digital loyalty cards (“Buy 5, Free 1 dip”).", "Expand pre-orders to nearby residential colleges.", "Offer group and event bulk bundles."],
    conclusion: "Choo-Choo-Rros successfully validated a low-overhead, student-focused snack delivery model at UMS, exceeding its follower target (261 vs. 150) while generating RM448 in sales with clear contingency plans.",
    reflection: "Running Choo-Choo-Rros taught our team of eight how to balance real production, logistics, finance, and digital marketing alongside university coursework. We learned that consistent communication, timely order batching, and adapting quickly to operational hiccups matter just as much as having a good recipe."
  }
};
