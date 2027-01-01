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
  lines: { web: "Web", ai: "AI and vision", hardware: "Hardware and networks", desktop: "Desktop" },
  projects: [
    { id: "skillex", name: "Skillex", lines: ["web"], image: "skillex",
      about: "Trade lessons instead of paying for them. Swipe through people nearby, lock in a trade, then chat or call in the browser and review each other.",
      tools: ["React", "Express", "Firebase", "Socket.IO", "WebRTC"],
      live: "https://semester-6-project-frontend.vercel.app", code: "skillex-web" },
    { id: "cybersentinel", name: "CyberSentinel AI", lines: ["ai", "web"], image: "cybersentinel",
      about: "An airport X-ray for the internet. A link becomes a suitcase: send it through and see the padlock, the real name and anything dangerous inside. It also sorts network traffic into normal and attacks.",
      tools: ["Next.js", "NestJS", "TypeScript", "scikit-learn", "Python"], code: "cybersentinel-ai" },
    { id: "smart-parking", name: "Smart Parking", lines: ["hardware", "web"], image: "parking",
      about: "A car park seen from above: drag your car into a free bay, choose how long you stay and take the ticket. One bay can be a real one, watched by an ESP32 sensor.",
      tools: ["Next.js", "React", "TypeScript", "Firebase", "ESP32"], code: "smart-parking-app" },
    { id: "rail-games", name: "Rail Games", lines: ["web"], image: "rail",
      about: "Four train games behind a wooden toy railway. I made the railway, the signal room and the planet puzzle; the 3D engine and the 1992 classic are my versions of open-source games.",
      tools: ["JavaScript", "React", "Three.js", "C++"],
      live: "https://malharshah04.github.io/rail-games/", code: "rail-games" },
    { id: "heist", name: "Heist: Hack the City", lines: ["web"], image: "heist",
      about: "A heist for two. One sneaks through a 3D building while the other hacks its made-up network from a laptop, and neither can finish alone. Play five jobs with a friend by room code, or with an AI partner.",
      tools: ["JavaScript", "Three.js", "WebRTC", "Vite"],
      live: "https://malharshah04.github.io/heist-hack-the-city/", code: "heist-hack-the-city" },
    { id: "chess-kingdoms", name: "Chess Kingdoms", lines: ["web"], image: "chess-kingdoms",
      about: "Conquer a map of medieval India where every battle is a chess puzzle or a short game against a ruler. It has 13 rulers, AI rivals on four levels and a story that teaches chess, in English and Hindi.",
      tools: ["JavaScript", "HTML", "CSS", "SVG"],
      live: "https://malharshah04.github.io/chess-kingdoms/", code: "chess-kingdoms" },
    { id: "gully-cricket", name: "Gully Cricket Online", lines: ["web"], image: "gully-cricket", alt: "Batting in a narrow Mumbai lane with a plastic crate as the stumps",
      about: "Street cricket in 3D, where the rules change with the place: a Mumbai lane, a terrace, a train platform, a stadium. Play the computer, or send a link and play friends 1 v 1 or 2 v 2.",
      tools: ["JavaScript", "Three.js", "WebRTC"],
      live: "https://malharshah04.github.io/gully-cricket-online/", code: "gully-cricket-online" },
    { id: "store", name: "Store Management", lines: ["desktop"], image: "store",
      about: "A shop counter in the browser. Press a product and it rides the belt past the scanner while the bill prints. Managers look after stock, bills and staff.",
      tools: ["Python", "SQLite", "JavaScript"], code: "store-management-python" },
    { id: "blades", name: "Blade Detection", lines: ["ai"], image: "blades",
      about: "Finds wind turbine blades in drone video and works out the angle of each one.",
      tools: ["Python", "YOLO"], code: "wind-turbine-blade-detection" },
    { id: "plates", name: "Licence Plates", lines: ["ai"], image: "plates",
      about: "The page is the back of a car. A video plays in the rear window while the program reads every Indian number plate in it, then hangs them on a wall sorted by state.",
      tools: ["Python", "OpenCV", "Tesseract", "Flask"], code: "licence-plate-detection" },
    { id: "students", name: "Student Predictor", lines: ["ai"], image: "students",
      about: "Shade an exam answer sheet and 200 decision trees vote on the maths result. Every empty bubble shows what it would change, and you can test the model on real students.",
      tools: ["Python", "scikit-learn", "pandas", "JavaScript"], code: "student-performance-predictor" },
    { id: "parking-board", name: "Parking Board", lines: ["hardware"], image: "parking-board", alt: "3D illustration of the parking board and its parts",
      about: "A board that watches four parking bays with distance sensors, lights and a small screen. The page runs its real code on a simulated board, so you can drag cars in and watch.",
      tools: ["KiCad", "Arduino", "C++", "JavaScript"], code: "smart-parking-hardware" },
    { id: "library", name: "Library in C", lines: ["desktop"], image: "library",
      about: "A library where the furniture is data structures: a shelf that sorts itself, 53 hash table drawers and rooms joined as a graph. The C code runs in the browser and you watch every step.",
      tools: ["C", "WebAssembly", "Data structures"], code: "library-management-c" },
    { id: "car-rental", name: "Car Rental Desk", lines: ["desktop"], image: "car-rental",
      about: "A Java desktop app that works like the board behind a rental desk. Every car is a key on a hook. Hand one over and a slip hangs there, turning red when the car is late.",
      tools: ["Java", "Swing", "MySQL"], code: "car-rental-management-java" },
    { id: "sevenfolds", name: "Sevenfolds", lines: ["web"], image: "sevenfolds",
      about: "A new design for a Mumbai property company's website, with enquiries saved to Firebase.",
      tools: ["JavaScript", "Firebase"], code: "7folds" },
    { id: "fest", name: "College Fest", lines: ["web"], image: "fest",
      about: "Three one-page event websites: a neon wall you switch on with a cord, sand you brush off a dinosaur, and a landscape where you drag the sun.",
      tools: ["HTML", "CSS", "JavaScript"], code: "college-fest-website" },
    { id: "taxi", name: "Taxi Booking", lines: ["web"], image: "taxi",
      about: "Pick two places on a map of Mumbai and a taxi drives between them while the meter runs. Then choose your car by its patterned ceiling and book it.",
      tools: ["HTML", "CSS", "JavaScript", "PHP"], code: "taxi-booking-website" },
    { id: "car-web", name: "Car Rental Web", lines: ["web"], image: "car-web",
      about: "Rent a car from a parking tower: tap one and the lift drives it out to you. Drag across free days, turn the key to pay, and the desk approves it.",
      tools: ["PHP", "MySQL", "JavaScript"], code: "car-rental-website-php" },
    { id: "travel", name: "Travel Agency", lines: ["desktop"], image: "travel",
      about: "A Java desktop app that looks out of a train window at eight drawn places in India. Pick a ticket or a hotel, and every booking becomes a stamp in your passport.",
      tools: ["Java", "Swing", "MySQL"], code: "travel-management-java" },
    { id: "cisco", name: "Cisco Networks", lines: ["hardware"], image: "cisco",
      about: "Packet Tracer designs for connected college campuses, with scripts that capture and study traffic.",
      tools: ["Cisco Packet Tracer", "Python"], code: "cisco-networking-project" }
  ],

  tools: {
    "Languages": ["Python", "JavaScript", "TypeScript", "Java", "C", "C++:cpp", "PHP"],
    "Web": ["React", "Next.js:nextjs", "Tailwind CSS:tailwindcss", "HTML", "CSS", "Node.js:nodejs", "Express:expressjs"],
    "Data": ["Firebase", "MySQL"],
    "AI and hardware": ["scikit-learn:scikitlearn", "OpenCV", "Arduino"]
  },
  stats: "https://raw.githubusercontent.com/malharshah04/malharshah04/output/stats.svg"
};
