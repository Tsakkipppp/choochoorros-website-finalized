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
    sell: "sellEvidence.jpeg", testimony: "testimony2.jpeg"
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
    weeklyPosts: [[2,18,8],[2,0,12],[0,6,10],[null,null,null],[null,null,null]],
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
    // Row: Batch, Channel, Packs, Sales (RM), Note. Totals are calculated for you.
    batchNote: "Estimated batch split, to be checked against order records. The last row is the gap between 64 packs × RM6.50 (RM416) and RM448 recorded sales.",
    batches: [
      ["Cooking Test / R&D", "Internal Testing", 0, 0, "Recipe and dip trial, not sold"],
      ["Pre-Order Batch 1", "WhatsApp / Google Form", 8, 52.0, "Initial demand testing"],
      ["Pre-Order Batch 2", "WhatsApp / Google Form", 9, 58.5, "Late-night dorm orders"],
      ["Pre-Order Batch 3", "WhatsApp / Google Form", 8, 52.0, "Dips packed in separate containers"],
      ["Pre-Order Batch 4", "WhatsApp / Google Form", 9, 58.5, "Grouped delivery slots"],
      ["Expo Batch 1", "UMS Expo Booth", 12, 78.0, "Booth opening, walk-in sales"],
      ["Expo Batch 2", "UMS Expo Booth", 10, 65.0, "Second delivery to booth"],
      ["Expo Batch 3", "UMS Expo Booth", 8, 52.0, "Final booth sales"],
      ["Delivery fees and other (to confirm)", "–", 0, 32, "Difference from recorded total"]
    ],
    batchCards: [
      ["Total production cycles", "7 batches (4 pre-order + 3 expo), plus 1 R&D cooking test"],
      ["Average per selling batch", "About 9 packs across the 7 selling batches"],
      ["Order channels", "Google Forms / WhatsApp pre-orders and walk-in expo booth (COD and DuitNow QR)"]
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
  },
  // One entry per member, keyed by Matric ID (same as about.team). Add new ones here.
  reflections: {
    "BI25110459": [
      "As General Manager, I started Choo-Choo-Rros by coming up with the idea together with Dani, and we presented it to the team on Google Meet. I provided a place to prepare the churros, completed my part of the BMC report, then fixed and refined the report before submission. I also made sure the marketing team stayed active. For all 4 pre-order batches, 3 expo batches and the cooking test, 7 whole days in total, I bought materials and made the dipping sauces, including most of the sauce for the expo. I helped decorate and set up our booth, handled it for several hours on expo day, and helped record our promotional videos.",
      "I learned that leading is less about giving instructions and more about being there when work needs doing. Giving up 7 whole days to production alongside classes and assignments was tiring, and small things like running short of time or ingredients could affect everyone. Working closely with Dani in the kitchen and checking in with the marketing team showed me how much clear, early communication helps.",
      "This course made me more confident in turning an idea into something people actually pay for. I have become more patient and more responsible for the final result, not only my own part. My biggest takeaway is that a good idea needs planning, consistency and a team that trusts each other."
    ],
    "BI25110450": [
      "My journey as Operations Manager began when Nata and I came up with the Choo-Choo-Rros idea and presented it on Google Meet. I completed my part of the BMC report and fixed it before submission. I handled the Google Form orders for every batch, went to buy materials, and cooked the churros for all 4 pre-order batches, 3 expo batches and the cooking test, 7 whole days altogether. I also made some of the dipping sauce for the expo, helped design and decorate the booth, and helped make and appeared in 5 promotional videos.",
      "The hardest part was keeping orders accurate and food fresh while still keeping up with coursework. Frying takes patience, and one missed order in a form can upset a customer. I learned to check details twice and prepare before each cooking day. Sharing the kitchen work with Nata and relying on teammates for materials and delivery made the load manageable.",
      "I grew from simply having an idea into someone who can run the daily work behind it. I am calmer under pressure and better at organising my time. The course taught me that operations decide whether customers come back, so quality and reliability matter as much as promotion."
    ],
    "BI25110243": [
      "As Logistics Executive, I created presentation slides on the BMC Operational and Value Foundation, the BMC Customer and Financial Structure, the Business Risk Analysis, and the Conclusion and Contingency Plan. I contributed to the BMC report, especially the contingency plan draft and the appendix. I helped design the expo booth, managed and tended it on expo day, and acted in 3 TikTok promotional videos.",
      "Preparing slides and report sections taught me to explain business ideas simply and to think honestly about what could go wrong. Fitting this around lectures and deadlines was not easy, and acting on camera took some courage. Feedback from teammates helped me improve my drafts, and tending the booth together showed me how quickly we needed to support one another.",
      "I am now more comfortable speaking to customers and trying things outside my usual role. My main takeaway is that a business needs a backup plan before problems happen, and that every small task contributes to how customers see us."
    ],
    "BI25110510": [
      "As Finance & Admin Manager, I gave ideas for the BMC content, distributed tasks for the BMC presentation and submitted the presentation video. I consulted Dr. Adeline for approval of our BMC idea and for advice on improving the presentation and report, then managed the report tasks and fixed the report after consultation. I provided transport to buy the first testing materials and temporary funding for every expense. Across 7 days, I bought and delivered cooking materials for all batches and delivered food for all batches, including the first and second cooking batches during the expo. I also prepared and tended the booth, took part in 4 promotional videos and developed this business e-portfolio website.",
      "Managing money, transport and paperwork at once was challenging, especially with classes in between. Fronting expenses taught me to keep track of every ringgit, and delivery taught me that timing affects food quality. Consulting our lecturer showed me the value of asking early, and dividing tasks clearly helped the team move together.",
      "I have become more organised, more accountable and better at solving problems as they appear. I learned that profit depends on careful cost records, and that cash flow matters even in a small student business. Feedback is something to act on, not something to fear."
    ],
    "BI25110132": [
      "As Logistics Executive, I created, decorated and designed the entire BMC structure. I also designed our booth for expo day and tended it on the day. For promotion, I acted in 6 TikTok videos and took part in 1 TikTok Live session.",
      "I learned that design is about making information easy to understand, not only making it look nice. Balancing design work and filming with coursework meant planning my time carefully, and speaking on Live was a real test of confidence because there are no retakes. Listening to teammates' ideas helped me adjust both the BMC and booth so they reflected all of us.",
      "This course helped me see creativity as a business skill. I am more confident presenting myself and our product, and more open to feedback. My takeaway is that clear branding and a welcoming booth can attract customers, but teamwork is what keeps everything running."
    ],
    "BI25110211": [
      "As Marketing Manager, I planned and coordinated our online promotional efforts across TikTok, Instagram, and Facebook to build awareness for Choo-Choo-Rros among UMS students. I worked on our posting schedule around peak late-night study hours, designed promotional posters and story updates, and helped keep our social media pages active before each pre-order batch and the expo. I also tracked our social media engagement—helping the team surpass our target by reaching 261 followers and 2,400 views—and contributed to our marketing sections in the BMC report and presentation.",
      "Keeping the content consistent while juggling lectures and assignments taught me how much planning goes into digital marketing. There were moments when engagement was slow or when we had to quickly post reminder stories before order cutoffs, so staying organized and working closely with the rest of the team to film videos and gather product photos made a big difference. Checking the numbers also helped me see which types of posts actually brought in student orders.",
      "This course showed me that good marketing is about understanding your audience's habits and communicating clearly, not just posting frequently. I feel much more confident managing brand messaging, reading basic analytics, and working under real deadlines. My biggest takeaway is that consistent visibility and genuine teamwork turn online views into real sales."
    ],
    "BI25110212": [
      "As Production Executive, I supported the preparation and packaging of our bite-sized churros and dipping sauces across the pre-order batches and expo days. I helped maintain quality control so that every pack met our standard—up to 20 crispy bite-sized churros with neatly packed dips—while assisting with ingredient prep, frying, and packing orders on schedule. Alongside production, I also helped out with the team's BMC work, booth preparations, and serving customers during the expo.",
      "Working on the production side alongside university coursework taught me how important timing, hygiene, and consistency are in a food business. Preparing larger batches for the expo was tiring, and we had to adapt quickly so the churros stayed fresh and crisp during transit and booth rushes. Coordinating with the operations and logistics members helped keep the workflow smooth even when orders peaked.",
      "Through this experience, I became more disciplined, adaptable, and comfortable working in a fast-paced team environment. I learned that behind every successful sale is careful preparation and attention to detail. My main takeaway is that product quality builds customer trust, and steady teamwork is what makes every batch possible."
    ]
  }
};
