export const eventCategories = [
  { name: "Technical Events", count: 11, planetId: "mercury" },
  { name: "Cultural Events", count: 3, planetId: "venus" },
  { name: "Sports & Entertainment Events", count: 5, planetId: "mars" },
  { name: "Academic Events", count: 4, planetId: "jupiter" },
  { name: "Entrepreneurship & Business Events", count: 2, planetId: "saturn" },
  { name: "Workshops & Training", count: 1, planetId: "uranus" },
  { name: "Management & Leadership Events", count: 2, planetId: "neptune" },
  { name: "Social & Awareness Events", count: 1, planetId: "earth" },
] as const;

export type EventCategory = (typeof eventCategories)[number]["name"];
export type PlanetId = (typeof eventCategories)[number]["planetId"];

export type PlanetDestination = {
  id: PlanetId;
  name: string;
  number: string;
  category: EventCategory;
  intro: string;
  color: string;
  accent: string;
  landscape?: string;
  landscapeAlt?: string;
};

export const planetDestinations: PlanetDestination[] = [
  { id: "mercury", name: "Mercury", number: "01", category: "Technical Events", intro: "Build, code, design and test ideas at the edge of technology.", color: "#a77d61", accent: "#ffbc7c", landscape: "/images/mercury-landscape.webp", landscapeAlt: "Craters and ridges across a Mercury-like landscape at sunrise" },
  { id: "venus", name: "Venus", number: "02", category: "Cultural Events", intro: "Find the stage for performance, art and creative expression.", color: "#d89a5c", accent: "#ffd19c" },
  { id: "earth", name: "Earth", number: "03", category: "Social & Awareness Events", intro: "Explore the ideas and conversations shaping the world we share.", color: "#3b8dbd", accent: "#7fe0dc" },
  { id: "mars", name: "Mars", number: "04", category: "Sports & Entertainment Events", intro: "Enter the arena for fast play, friendly rivalry and shared thrills.", color: "#b94e37", accent: "#ff8768" },
  { id: "jupiter", name: "Jupiter", number: "05", category: "Academic Events", intro: "Push your curiosity further through research, science and problem-solving.", color: "#b78055", accent: "#f1bd8c" },
  { id: "saturn", name: "Saturn", number: "06", category: "Entrepreneurship & Business Events", intro: "Turn sharp observations and bold ideas into ventures with purpose.", color: "#b29b68", accent: "#f0db9d" },
  { id: "uranus", name: "Uranus", number: "07", category: "Workshops & Training", intro: "Get hands-on, practice new skills and learn by doing.", color: "#4f9da7", accent: "#9df4ef" },
  { id: "neptune", name: "Neptune", number: "08", category: "Management & Leadership Events", intro: "Debate, lead and shape the decisions that move communities forward.", color: "#3769bb", accent: "#83b6ff" },
];

export type EventItem = {
  title: string;
  category: EventCategory;
  summary?: string;
  coordinator?: string;
  date?: string;
  time?: string;
  venue?: string;
  individualFee?: string;
  teamFee?: string;
  prizes?: string;
  tracks?: string[];
};

export const hackathonTracks = [
  { name: "AgriTech", coordinator: "Dr. Manish Kumar" },
  { name: "HealthTech", coordinator: "Dr. Shally Singh" },
  { name: "FinTech", coordinator: "Ms. Pratima Rawat" },
  { name: "Renewable Energy", coordinator: "Dr. Deepak Gautam" },
  { name: "EdTech", coordinator: "Dr. Ashwin Patwa & Tanvi Thakur" },
  { name: "BioTech", coordinator: "Dr. Gunnjeet Kaur" },
] as const;

export const events: EventItem[] = [
  { title: "Project Expo", category: "Technical Events", coordinator: "Dr. Awanit Kumar; Dr. Rohit Maheshwari", date: "7 January 2027", time: "10 AM–3 PM", venue: "Pathway, in front of ATM to Dome", teamFee: "₹300", tracks: ["Software", "IoT", "Not-IoT Hardware", "Management", "Science", "Others"] },
  { title: "Robotic Innovation Challenge", category: "Technical Events", coordinator: "Mr. Harsh Verma; Mr. Gaurav Jain", date: "8 January 2027", time: "10 AM–3 PM", tracks: ["Robotic Arm", "RoboWar", "Robo Social Application", "Drones", "Industrial Automation", "AI Powered Robo", "Robo Football"] },
  { title: "Grand Hackathon", category: "Technical Events", summary: "A 24-hour team hackathon with six tracks and a combined prize pool of ₹18,000.", coordinator: "Mr. Deepak Mahawar", date: "8–9 January 2027", time: "9 AM–5 PM", venue: "Seminar Hall", teamFee: "₹200", prizes: "1st ₹11,000 · 2nd ₹5,000 · 3rd ₹2,000", tracks: ["AgriTech", "HealthTech", "FinTech", "Renewable Energy", "EdTech", "BioTech"] },
  { title: "Promptify – Prompt Engineering Arena", category: "Technical Events", coordinator: "Miss Pragya Shukla" },
  { title: "Bug Hunt & Code Auditor", category: "Technical Events", coordinator: "Dr. Praveen Goyal; Dr. Abid Hussain", date: "7–8 January 2027", time: "10:30 AM–3:30 PM", venue: "C-201–C-202", teamFee: "₹300", prizes: "1st ₹3,100 · 2nd ₹2,100 · 3rd ₹1,100" },
  { title: "Web & UI/UX Design Challenge", category: "Technical Events", coordinator: "Ms. Suman Shaktawat; Ms. Namrata Kashyap" },
  { title: "Capture the Flag (Cyber Security & Blockchain)", category: "Technical Events", coordinator: "Ms. Shalini Chawla", date: "9 January 2027", time: "9 AM–5 PM", venue: "C-201 & C-202", teamFee: "₹300", prizes: "1st ₹11,000 · 2nd ₹5,000", tracks: ["Blockchain", "Ethical Hacking", "Others"] },
  { title: "Space Tech Exhibition", category: "Technical Events", coordinator: "Dr. Priya Agarwal; Dr. K. K. Soni", date: "9 January 2027", time: "9:30 AM–4:30 PM", venue: "Open Ground / Hostel Area", individualFee: "₹500", teamFee: "₹500", prizes: "Prize pool ₹23,000 · 1st ₹10,000 · 2nd ₹8,000 · 3rd ₹5,000" },
  { title: "Quantum Challenge", category: "Technical Events", coordinator: "Dr. Bhavesh; Dr. Shreya", date: "9 January 2027", time: "9:30 AM–4:30 PM", tracks: ["Polarization Demo", "Hybrid Quantum Sensor", "LED Qubit Model", "Laser BB84", "Sensor Anomaly Dashboard"] },
  { title: "Nanotech Innovation & Challenge", category: "Technical Events", coordinator: "Dr. Meenakshi Kumari", date: "8–9 January 2027", time: "9:30 AM–4:30 PM", venue: "C-002 & Seminar Hall" },
  { title: "Agri Expo: Value-Added Products & Sustainable Organic Farming Tech", category: "Technical Events", coordinator: "Dr. Dheerendra Kumar" },

  { title: "Reel & Content Creator Contest", category: "Cultural Events", coordinator: "Ms. Mannu Soni", date: "7–9 January 2027", time: "9 AM–4 PM", venue: "Across the event campus", individualFee: "Open category ₹100 per student; junior category ₹50 per student", prizes: "Junior: ₹2,500 / ₹1,500 / ₹700 · Open: ₹3,100 / ₹2,100 / ₹1,100" },
  { title: "Rangmanch 2027", category: "Cultural Events", coordinator: "Dr. Anita Singh; Dr. Hemlata Sharma", date: "7–8 January 2027", time: "10 AM–7 PM", venue: "OAT Area", individualFee: "₹100", teamFee: "Duet ₹250 · Groups ₹500", prizes: "1st ₹11,000 · 2nd ₹7,000 · 3rd ₹5,000 per category" },
  { title: "Clay Art Competition", category: "Cultural Events", coordinator: "Dr. Anjali Ramaria", date: "8–9 January 2027", time: "Workshop 10 AM–2 PM · Exhibition 10 AM–3 PM", venue: "Workshop: Room B-202 · Exhibition: OAT Area", individualFee: "₹100", prizes: "Prize pool ₹4,600 · 1st ₹2,100 · 2nd ₹1,500 · 3rd ₹1,000" },

  { title: "E-Sports Tournament", category: "Sports & Entertainment Events", coordinator: "Mr. Harsh Verma; Mr. Abhijeet Anand", date: "7–9 January 2027", time: "1–3 PM", venue: "C-206 (CS) & C-207 (BGMI)", tracks: ["PUBG Mobile", "Counter-Strike 2"] },
  { title: "Farm King", category: "Sports & Entertainment Events", coordinator: "Dr. Mahaveer Suman; Dr. Rohitashav Nagar", date: "8–9 January 2027", time: "9:30 AM–12:30 PM", venue: "OAT Area", individualFee: "₹100", teamFee: "₹200", prizes: "Prize pool ₹6,000 · 1st ₹3,000 · 2nd ₹2,000 · 3rd ₹1,000" },
  { title: "Escape Room (City Escape)", category: "Sports & Entertainment Events", coordinator: "Mr. Prashant Gupta" },
  { title: "Battleship", category: "Sports & Entertainment Events", coordinator: "Ms. Megha Gandhi; Ms. Kashish Tiwari" },
  { title: "Technovation Mafia", category: "Sports & Entertainment Events", coordinator: "Dr. Tanay Bhardwaj" },

  { title: "Research Spark: Paper & Poster Presentation + Research Methodology Masterclass", category: "Academic Events", summary: "Research methodology and presentation masterclasses followed by poster and paper presentations.", coordinator: "Dr. Abid Hussain; Dr. Pratima Rawal; Dr. Meenakshi; Dr. Awneet; Dr. Rupali Sharma; Dr. Vijay Kumar", date: "7–9 January 2027", time: "Masterclasses 10 AM–12 PM on 7 January; poster presentation 7 January; papers 8–9 January", venue: "C-208; Gallery, 2nd Floor", individualFee: "₹100", prizes: "Paper: ₹3,100 / ₹2,100 / ₹1,100 · Poster: ₹2,100 / ₹1,100", tracks: ["AI", "Technology Driven Solutions", "Sustainable Development", "Interdisciplinary Research", "Others"] },
  { title: "Global Mathematics Challenge", category: "Academic Events", coordinator: "Dr. Hemlata Saxena" },
  { title: "Science Quiz", category: "Academic Events", coordinator: "Dr. Bhawna Mehla" },
  { title: "HPLC Drug Analysis Competition", category: "Academic Events", coordinator: "Dr. Girish Vyas" },

  { title: "Data Tycoon (Business Analytics & Data Visualization)", category: "Entrepreneurship & Business Events", coordinator: "Dr. Neelima Modi" },
  { title: "Pitch Perfect 2027", category: "Entrepreneurship & Business Events", coordinator: "Dr. Richa Gulati; Dr. Shubhangi; Dr. Jyoti", date: "8 January 2027", time: "9:30 AM–4:30 PM", venue: "Seminar Hall & one lab room", teamFee: "₹300", prizes: "University: 1st ₹11,000 · 2nd ₹5,100 · School: 1st ₹11,000 · 2nd ₹5,100" },

  { title: "Hands-on Work Expo – Sports Taping & Cupping Skills", category: "Workshops & Training", coordinator: "Dr. Pushpendra Yaduvanshi" },

  { title: "Legislative Drafting Competition", category: "Management & Leadership Events", coordinator: "Mr. Harsh Tripathi", date: "7–8 January 2027", time: "10 AM–4 PM", venue: "Online", individualFee: "₹250", teamFee: "₹500", prizes: "Winner ₹5,000 · 1st runner-up ₹3,000 · 2nd runner-up ₹2,000" },
  { title: "Mock Parliament", category: "Management & Leadership Events", coordinator: "Ms. Prachi Jain", date: "7–8 January 2027", time: "10 AM–4 PM", venue: "Seminar Hall", individualFee: "₹300", teamFee: "₹700", prizes: "Best Parliamentarian ₹5,000 · Speaker’s Panel, Minister & Opposition Member ₹3,000 each · Best Delegation ₹1,000" },

  { title: "One Nation One Election", category: "Social & Awareness Events", coordinator: "Dr. Ravindra" },
];

export function eventSlug(title: string) {
  return title.toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function findEvent(slug: string) {
  return events.find(event => eventSlug(event.title) === slug);
}

export function findPlanet(slug: string) {
  return planetDestinations.find(planet => planet.id === slug);
}

export function eventsForCategory(category: EventCategory) {
  return events.filter(event => event.category === category);
}
