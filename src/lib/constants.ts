export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Trips", href: "/trips" },
  { label: "Destinations", href: "/destinations" },
  { label: "Custom Trips", href: "/custom-trips" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const TRIPS = [
  {
    id: "1",
    name: "Monsoon Escape Bhutan With Annu Sia",
    subtitle: "Bhutan Tour with Annu Sia",
    location: "Bhutan",
    dates: "Jun 25 – Jul 1, 2025",
    duration: "6N/7D",
    price: 39900,
    originalPrice: 45000,
    savings: 5100,
    spotsLeft: 6,
    tag: "MONSOON SPECIAL" as const,
    tagColor: "bg-forest",
    image:
      "/trip_1.png",
    host: { name: "Annu Sia", avatar: "" },
    highlights: [
      "Places covered: Thimphu, Punakha & Paro",
      "Tiger's Nest (Paro Taktshang) hike",
      "Dochula Pass & 108 stupas",
      "Punakha Dzong & suspension bridge",
      "Chelela Pass viewpoints",
      "Anusha, founder, leading the group",
    ],
    itinerary: [
      { day: 1, title: "Arrival at Bagdogra and Phuntsholing", description: "Welcome to Bhutan. After you land in Bagdogra, we will drive towards Phuntsholing, a border town. Our team will assist you in crossing into Bhutan. We will explore the Zangtopelri Lhakhang/ temple and have an introductory dinner. Overnight at Phuntsholing." },
      { day: 2, title: "Phuntsholing to Thimphu", description: "After breakfast, we will complete the immigration and drive towards Thimphu, the capital of Bhutan. We will stop for sightseeing on the way since we will be seeing a lot of waterfalls, stupas, and beautiful scenery today. After checking into your hotel in Thimphu, we will go out to explore Thimphu town in the evening. Overnight at Thimphu." },
      { day: 3, title: "Thimphu Highlights", description: "After breakfast, we will visit Buddha point and memorial chorten, and visit Takin Preservation Centre. We will spend some time at Simply Bhutan. In the evening we will explore the handicraft market in Thimphu. Overnight at Thimphu." },
      { day: 4, title: "Punakha Day Trip", description: "We will check out from the hotel and head to Punakha. On the way, we will stop at Dochula Pass and enjoy the beautiful Himalayan ranges and 108 stupas, one of the most famous places in Bhutan. Upon arrival in Punakha, we will visit suspension bridge, Punakha dzong and the famous fertility temple. We will have a picnic lunch by the river side and travel to Paro. Overnight in Paro." },
      { day: 5, title: "Tiger's Nest Hike and Paro Exploration", description: "We will hike to Paro Taktshang (Tiger Nest) early in the morning after a very light breakfast. The hike can take between 3 to 5 hrs both ways depending upon the person. There's horses for those who cannot hike to take you mid way. Post hike, you are free to explore Paro town for personal shopping or sightseeing. Overnight at Paro." },
      { day: 6, title: "Paro to Phuntsholing via Chelela Pass", description: "Today we will leave Paro and travel to Phuntsholing. On the way, visit Chelela Pass and stop at view points. Upon reaching Phuntsholing, we will visit Kharbandi Lakhang. We will have our last dinner together with the group. Overnight at Phuntsholing." },
      { day: 7, title: "Departure", description: "It's the end of our trip today. Post breakfast, we will bid farewell to everyone." },
    ],
    includes: ["SDF (₹1200/day govt fee)", "Stay (twin-sharing)", "Breakfast & Dinner", "Transportation within Bhutan", "Pickup & drop (Bagdogra)", "Sightseeing + guide", "Anusha, founder, leading the group"],
    excludes: ["Flights/train till Bagdogra", "Lunch", "Entry fees", "Personal expenses (shopping, tips, etc.)"],
  },
  {
    id: "2",
    name: "Bhutan Thimphu Tshechu With Annu Sia",
    subtitle: "Tshechu Festival Tour with Annu Sia",
    location: "Bhutan",
    dates: "Sep 20 – Sep 26, 2025",
    duration: "6N/7D",
    price: 43500,
    originalPrice: 70000,
    savings: 26500,
    spotsLeft: 8,
    tag: "FESTIVAL SPECIAL" as const,
    tagColor: "bg-coral",
    image:
      "/trip_2.png",
    host: { name: "Annu Sia", avatar: "" },
    highlights: [
      "Witness the magnificent Thimphu Tshechu festival",
      "Sacred cham dances at Tashichho Dzong",
      "Tiger's Nest Monastery hike",
      "Dochula Pass & 108 memorial chortens",
      "Punakha Dzong & suspension bridge",
      "Paro Airport viewpoint experience",
    ],
    itinerary: [
      { day: 1, title: "Arrival at Bagdogra and Phuntsholing", description: "Welcome to Bhutan. After you land in Bagdogra, we will drive towards Phuntsholing, a border town. Our team will assist you in crossing into Bhutan and check in to your hotel. We will explore the Zangtopelri Lhakhang/ temple and have an introductory dinner. Overnight in Phuntsholing." },
      { day: 2, title: "Phuntsholing to Thimphu", description: "Today, we will complete the immigration and drive towards Thimphu, the capital of Bhutan. We will stop for sightseeing on the way since we will be seeing a lot of waterfalls, Gedu stupas, and beautiful scenery. After checking in to your hotel in Thimphu, we will go out to explore Thimphu town in the evening. Overnight in Thimphu." },
      { day: 3, title: "Thimphu Tshechu", description: "After breakfast, we will witness the magnificent Thimphu Tshechu, Bhutan's most celebrated mask dance festival, held at the iconic Tashichho Dzong. The vibrant costumes, sacred cham dances, and the electric atmosphere of locals and visitors gathered together make this an absolutely unforgettable experience. Following the Tshechu, we will visit Buddha Dordenma (Buddha Point), the stunning 169 foot golden Buddha that watches over the Thimphu valley. We will head to Takin Preserve, home to Bhutan's unique and rare national animal, before rounding off the day with a visit to the Memorial Chorten. Overnight in Thimphu." },
      { day: 4, title: "Punakha Day Excursion", description: "We will start the day with a scenic morning drive up to Dochula Pass, where 108 memorial chortens dot the hilltop and on a clear day, the snow capped Himalayas stretch beautifully across the horizon. From there, we will head down to the lush valley of Punakha, where we will cross the iconic suspension bridge swaying above the Mo Chhu river, visit the magnificent Punakha Dzong, and stop at the beloved Chimi Lhakhang fertility temple. As evening falls, we shall make our way back to Paro. Overnight in Paro." },
      { day: 5, title: "Tiger Nest Hike", description: "After a light breakfast, we will begin our hike up to Paro Taktsang, famously known as the Tiger's Nest Monastery, one of Bhutan's most iconic and sacred sites, perched dramatically on a cliffside at 3,120m. The hike takes around four to five hours depending on your pace, with a cafeteria stop midway where you can rest and take in the breathtaking views. Once we descend, the rest of the afternoon is yours to freely explore Paro town. Overnight in Paro." },
      { day: 6, title: "Paro to Phuntsholing", description: "After breakfast, we will visit the famous Paro Airport viewpoint, one of the few places in the world where you can watch planes dramatically navigate through the mountains. We then begin our journey towards Phuentsholing, stopping along the way at a beautiful waterfall and soaking in the lush scenic landscapes as we descend from the mountains. Upon arrival in Phuentsholing, settle in the hotel. Overnight in Phuntsholing." },
      { day: 7, title: "Departure from Bhutan", description: "After a leisurely breakfast at the hotel, we will check out and take a moment to soak in one last look at this magical kingdom. As we cross the border, we will bid a fond farewell to Bhutan. Safe travels, and until we meet again!" },
    ],
    includes: ["6 Nights accommodation in 3 star hotels (double sharing)", "Pick up and drop from Bagdogra airport", "Complimentary Breakfast and dinner", "Complimentary Tourist Sim Card", "All transfers and sightseeing as per itinerary", "Driver allowances, toll tax, parking charges", "Licensed Bhutanese Tour Guide", "5% GST and 5% TCS as per government norms", "Visa Cost / Sustainable Development Fee (SDF)"],
    excludes: ["Flight/train until Bagdogra", "Lunch & extra meals/beverages not mentioned", "Monument fees", "Expenses caused by reasons beyond our control (flight cancellations, weather, etc.)", "Personal shopping & tips", "Travel Insurance"],
  },
];

export const TRAVEL_STYLES = [
  {
    label: "Group Trips",
    description: "Curated small-group journeys with like-minded travelers.",
    icon: "group",
  },
  {
    label: "Festival Trips",
    description:
      "Experience Bhutan's vibrant festivals and cultural celebrations.",
    icon: "festival",
  },
  {
    label: "Custom Trips",
    description: "Private trips shaped around your dates, pace, and interests.",
    icon: "custom",
  },
  {
    label: "Creator-led Trips",
    description:
      "Travel with storytellers, photographers, and passionate hosts.",
    icon: "creator",
  },
  {
    label: "Cultural Journeys",
    description:
      "Deep dives into local culture, traditions, and heritage.",
    icon: "cultural",
  },
  {
    label: "Treks",
    description:
      "Scenic treks and adventures for all experience levels.",
    icon: "trek",
  },
  {
    label: "Slow Travel",
    description:
      "Unhurried journeys that let you truly connect with a place.",
    icon: "slow",
  },
];

export const TRUST_FEATURES = [
  {
    icon: "smallGroup",
    title: "Small Group Sizes",
    description: "Average 6–12 travelers",
  },
  {
    icon: "localSupport",
    title: "Local Support",
    description: "We're with you throughout",
  },
  {
    icon: "transparent",
    title: "Transparent Pricing",
    description: "No hidden costs",
  },
  {
    icon: "customizable",
    title: "Customizable Trips",
    description: "Made for your interests",
  },
  {
    icon: "solo",
    title: "Solo Travelers Welcome",
    description: "Many join us solo",
  },
];

export const DESTINATION_TAGS = [
  "Monasteries & Culture",
  "Local Food & Homes",
  "Festivals & Celebrations",
  "Scenic Valleys",
  "Soft Adventure",
  "Mindful Travel",
];

export const WHY_FEATURES = [
  {
    icon: "smallGroup",
    title: "Small Group Sizes",
    description: "Meaningful experiences with space to breathe.",
  },
  {
    icon: "localExperts",
    title: "Local Experts",
    description: "Guides and hosts who know Bhutan deeply.",
  },
  {
    icon: "stays",
    title: "Thoughtful Stays",
    description: "Comfortable, characterful and handpicked.",
  },
  {
    icon: "pricing",
    title: "Clear & Honest Pricing",
    description: "Everything you need to know, upfront.",
  },
  {
    icon: "support",
    title: "Support Throughout",
    description: "We're here before, during and after your trip.",
  },
  {
    icon: "customize",
    title: "Customizable",
    description: "Your journey, your pace, your way.",
  },
];

export const TESTIMONIALS = [
  {
    id: "1",
    quote:
      "Nomadifly made Bhutan feel deeply personal. Every day had something beautiful, but nothing felt rushed.",
    author: "Aditi S.",
    tripName: "Bhutan Festival Journey",
    rating: 5,
  },
  {
    id: "2",
    quote:
      "The team took care of every detail. The local hosts, stays, food and experiences were all exceptional.",
    author: "Rahul M.",
    tripName: "Bhutan Spring Journey",
    rating: 5,
  },
  {
    id: "3",
    quote:
      "I joined solo and left with lifelong friends. This trip was more than I expected in every way.",
    author: "Meera I.",
    tripName: "Bhutan Slow Travel Journey",
    rating: 5,
  },
];

export const FAQS = [
  {
    question: "Are the trips beginner friendly?",
    answer:
      "Absolutely! Our trips are designed for all experience levels. We ensure comfortable pacing and provide support throughout.",
  },
  {
    question: "Can I join as a solo traveler?",
    answer:
      "Yes! Many of our travelers join solo. It's a great way to meet like-minded people while exploring Bhutan.",
  },
  {
    question: "What is included in the price?",
    answer:
      "Our prices include accommodation, meals, local transport, guides, permits, and all planned activities. Flights are not included.",
  },
  {
    question: "Can I customize a Bhutan trip?",
    answer:
      "Of course! We offer fully customizable private trips tailored to your dates, interests, and pace.",
  },
  {
    question: "Do you help with permits and support?",
    answer:
      "Yes, we handle all permits, visas, and logistics. Our team supports you before, during, and after your journey.",
  },
];
