// Everything the website says about you lives here. Change it and refresh the page.
// A section with an empty list ([]) stays hidden until you add something.
const SITE = {
  email: "shahmalhar3@gmail.com",
  resume: "", // put resume.pdf in the main folder, then write "resume.pdf" here
  links: [
    ["GitHub", "https://github.com/malharshah04"],
    ["LinkedIn", "https://www.linkedin.com/in/shahmalhar/"],
    ["Instagram", "https://www.instagram.com/malharshah__/"],
    ["YouTube", "https://www.youtube.com/@youthoob10"],
    ["LeetCode", "https://leetcode.com/u/malharshah/"],
    ["TryHackMe", "https://tryhackme.com/p/shahmalhar3"]
  ],

  // { role: "", company: "", dates: "", place: "", points: ["", ""] }
  experience: [],
  // { event: "", result: "", date: "", about: "" }
  hackathons: [],
  // { name: "", from: "", date: "", link: "" }
  certificates: [],

  // The first line listed gives the project its colour.
  lines: { web: "Web", ai: "AI and vision", hardware: "Hardware", desktop: "Desktop" },
  projects: [
    { id: "skillex", name: "Skillex", lines: ["web"], image: "skillex",
      about: "Trade skills with people nearby. List what you can teach, find matches on a map, then talk in chat rooms and watch short courses.",
      tools: ["React", "Express", "Firebase", "Leaflet"],
      live: "https://semester-6-project-frontend.vercel.app", code: "skillex-web" },
    { id: "cybersentinel", name: "CyberSentinel AI", lines: ["ai", "web"], image: "cybersentinel",
      about: "Checks links for phishing and network traffic for attacks, and explains the results in one dashboard.",
      tools: ["Next.js", "NestJS", "scikit-learn"], code: "cybersentinel-ai" },
    { id: "smart-parking", name: "Smart Parking", lines: ["hardware", "web"], image: "parking",
      about: "Find and book a parking spot in Mumbai. An ESP32 with a distance sensor reports whether a real slot is free, and the map updates on its own.",
      tools: ["Next.js", "Firebase", "ESP32"], code: "smart-parking-app" },
    { id: "rail-games", name: "Rail Games", lines: ["web"], image: "rail",
      about: "Four train games on one page, from driving Indian locomotives in 3D to running signals at a Mumbai station. My changes to open-source games, credited in the repository.",
      tools: ["JavaScript", "WebGL", "C++"],
      live: "https://malharshah04.github.io/rail-games/", code: "rail-games" },
    { id: "store", name: "Store Management", lines: ["desktop"], image: "store",
      about: "Runs a shop from one desktop program: stock, employees, invoices and customer bills.",
      tools: ["Python", "SQLite"], code: "store-management-python" },
    { id: "blades", name: "Blade Detection", lines: ["ai"],
      about: "Finds wind turbine blades in drone video and works out the angle of each one.",
      tools: ["Python", "YOLO"], code: "wind-turbine-blade-detection" },
    { id: "plates", name: "Licence Plates", lines: ["ai"],
      about: "Finds Indian number plates in a video, reads the text and charts the cars by state.",
      tools: ["Python", "OpenCV"], code: "licence-plate-detection" },
    { id: "students", name: "Student Predictor", lines: ["ai"],
      about: "Predicts a final maths result from study habits, family background and lifestyle.",
      tools: ["Python", "scikit-learn"], code: "student-performance-predictor" },
    { id: "parking-board", name: "Parking Board", lines: ["hardware"],
      about: "The circuit, PCB and firmware for a monitor that watches four parking slots.",
      tools: ["C++", "Arduino"], code: "smart-parking-hardware" },
    { id: "library", name: "Library in C", lines: ["desktop"],
      about: "A book manager that uses 8 data structures, 6 sorting methods and 3 ways to search.",
      tools: ["C"], code: "library-management-c" },
    { id: "car-rental", name: "Car Rental", lines: ["desktop"],
      about: "Tracks cars, customers, rentals, returns and late fines for a rental agency.",
      tools: ["Java", "MySQL"], code: "car-rental-management-java" }
  ],

  tools: {
    "Languages": ["Python", "JavaScript", "TypeScript", "Java", "C", "C++:cpp", "PHP"],
    "Web": ["React", "Next.js:nextjs", "Tailwind CSS:tailwindcss", "HTML", "CSS", "Node.js:nodejs", "Express:expressjs"],
    "Data": ["Firebase", "MySQL"],
    "AI and hardware": ["scikit-learn:scikitlearn", "OpenCV", "Arduino"]
  },
  stats: "https://raw.githubusercontent.com/malharshah04/malharshah04/output/stats.svg"
};
