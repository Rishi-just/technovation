export const eventCategories = [
  { name: "Hardware", count: 10 },
  { name: "Software", count: 10 },
  { name: "Innovation Challenges", count: 10 },
  { name: "Competitions", count: 9 },
  { name: "Expos, Workshops and Conclaves", count: 4 },
  { name: "Fun / Filler Events", count: 8 },
] as const;

export type EventCategory = (typeof eventCategories)[number]["name"];
export type EventItem = {
  title: string;
  category: EventCategory;
  summary?: string;
  coordinator?: string;
  format?: string;
  isHackathonTrack?: boolean;
};

export const hackathonTracks = [
  { name: "AgriTech", coordinator: "Dr. Manish Kumar" },
  { name: "HealthTech", coordinator: "Dr. Abhishek Nagar" },
  { name: "FinTech (incl. blockchain / crypto)", coordinator: "Ms. Richa Gulati" },
  { name: "Renewable Energy", coordinator: "Dr. Deepak Gautam" },
  { name: "EdTech", coordinator: "Dr. Anil Soni" },
  { name: "BioTech", coordinator: "Dr. Gunnjeet Kaur" },
  { name: "EV & Smart Mobility", coordinator: "Mr. Deepak Badal" },
] as const;

export const events: EventItem[] = [
  { title: "Project & Hardware Exhibition", category: "Hardware", summary: "Working-model / project display with judging", coordinator: "Dr. Awanit Kumar" },
  { title: "IoT Application Challenge", category: "Hardware", summary: "IoT solution demonstration", coordinator: "Dr. Rohit Maheshwari" },
  { title: "Robo War", category: "Hardware", summary: "Push-Out Robot Competition", coordinator: "Mr. Deepak Mahawar", format: "Hardware · Push-Out Robot Competition" },
  { title: "Robo Soccer", category: "Hardware", summary: "Robot football league and final", coordinator: "Mr. Deepak Badal & Dr. Krishna Kumar Soni" },
  { title: "Line Follower Robot", category: "Hardware", summary: "Speed / accuracy race on a track", coordinator: "Mr. Gaurav Jain" },
  { title: "Robotic Arm Competition", category: "Hardware", summary: "Pick-and-place task challenge", coordinator: "Mr. Harsh Verma" },
  { title: "Drone Making & Applications Competition", category: "Hardware", summary: "Build, fly and showcase applications", coordinator: "Mr. Gaurav Jain & Dr. Bhavesh Dahdeech" },
  { title: "Rocket Lift-Off & Propulsion Challenge", category: "Hardware", summary: "Outdoor launch / propulsion design", coordinator: "Mr. Rajendra Kumar Saxena & Dr. K. K. Soni" },
  { title: "Satellite Design Competition & Expo", category: "Hardware", summary: "Design, model and present a satellite", coordinator: "Dr. Priya Agarwal & Dr. Bhavesh" },
  { title: "Eco Circuit Design Challenge", category: "Hardware", summary: "Electronics circuit design and build", coordinator: "Mr. Shashank" },
  { title: "Code Hunt", category: "Software" },
  { title: "Promptify: Prompt Engineering Arena", category: "Software" },
  { title: "Data Tycoon (Business Analytics & Data Visualization)", category: "Software" },
  { title: "Competitive Coding & Algorithm Contest", category: "Software" },
  { title: "Quantum Challenge", category: "Software" },
  { title: "Capture the Flag (Cyber Security & Blockchain)", category: "Software" },
  { title: "Bug Hunt & Code Auditor", category: "Software" },
  { title: "Web Development & No-Code App Challenge", category: "Software" },
  { title: "UI/UX Design Challenge (Disaster-based)", category: "Software" },
  { title: "AI Arena (AI Strategist)", category: "Software" },
  { title: "Grand Hackathon (24-hr)", category: "Innovation Challenges", summary: "Main hackathon, track-wise · Pitching on Day 2", coordinator: "Mr. Deepak Mahawar", format: "24-hour hackathon · 7 tracks" },
  ...hackathonTracks.map(track => ({ title: track.name, category: "Innovation Challenges" as const, summary: "Track under Grand Hackathon", coordinator: track.coordinator, isHackathonTrack: true })),
  { title: "Ideathon (Innovate X)", category: "Innovation Challenges", summary: "Idea pitch to jury", coordinator: "Dr. Shubhangi" },
  { title: "Nano Quest", category: "Innovation Challenges", summary: "Nanotech innovation & challenge", coordinator: "Dr. Meenakshi Kumari" },
  { title: "Research Spark: Paper & Poster Presentation + Research Methodology Masterclass", category: "Competitions" },
  { title: "3rd CPU Moot Court Competition 2026", category: "Competitions" },
  { title: "Debate: Electoral Reforms vs Electoral Promises", category: "Competitions" },
  { title: "Legislative Drafting Competition", category: "Competitions" },
  { title: "Global Mathematics Challenge", category: "Competitions" },
  { title: "HPLC Drug Analysis Competition", category: "Competitions" },
  { title: "On-Spot Creative Fine Arts Competition & Exhibition", category: "Competitions" },
  { title: "Hands-on Photography Competition", category: "Competitions" },
  { title: "Reel & Content Creator Contest", category: "Competitions" },
  { title: "Startup Conclave with MSME", category: "Expos, Workshops and Conclaves" },
  { title: "Agri Expo: Value-Added Products & Sustainable Organic Farming Tech", category: "Expos, Workshops and Conclaves" },
  { title: "Corporate Exhibition", category: "Expos, Workshops and Conclaves" },
  { title: "Workshop: Kriyas & Mudras for Mental Health", category: "Expos, Workshops and Conclaves" },
  { title: "Escape Room (City Escape)", category: "Fun / Filler Events" },
  { title: "Tech Mafia", category: "Fun / Filler Events" },
  { title: "Battleship (Tech Edition)", category: "Fun / Filler Events" },
  { title: "Botanical Bit (Green Treasure Hunt)", category: "Fun / Filler Events" },
  { title: "Space Quiz & Space Art", category: "Fun / Filler Events" },
  { title: "E-Sports Tournament", category: "Fun / Filler Events" },
  { title: "Bite Break (Food Fest)", category: "Fun / Filler Events" },
  { title: "Musical Evening", category: "Fun / Filler Events" },
];

export function eventSlug(title: string) {
  return title.toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function findEvent(slug: string) {
  return events.find(event => eventSlug(event.title) === slug);
}

