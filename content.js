// START HERE. Change the text inside the double quotes, then save and refresh.
// Leave the commas in place. Use true or false for the switches.

const profile = {
  name: "Manohar B",                // Header, opening, footer and showreel
  headline: "Manohar",              // Large text behind the portrait
  role: "Web Developer",
  secondRole: "Digital Marketer",   // Use "" to hide this line
  city: "Madurai, India",
  timeZone: "Asia/Kolkata",
  email: "manoharshan.max@gmail.com",
  linkedin: "https://www.linkedin.com/in/manohar-sharma-8681ba324/",
  resume: "Manohar_B_Resume.pdf",
  photo: "assets/manohar.webp",
  useOriginalCutout: true,          // Set to false for your own transparent photo
  showIntro: true,
  showReel: true,
};

// HOME, ABOUT AND CONTACT

const bio = {
  summary: "I’m a commerce student at SRNM College in Sattur. I built my department’s conference website. Outside college, I edit videos for 3fx.in and work on digital marketing at Airlinks.",
  heading: "Web development & marketing",
  paragraphs: [
    "I study B.Com (Computer Applications) at Sri S. Ramaswamy Naidu Memorial College in Sattur. I’m due to graduate in 2027.",
    "I built the website for my department’s international conference. I also work on digital marketing for Airlinks and run Sparefixer, my college project for finding vehicle parts and mechanics.",
    "Away from work, I shoot and edit videos, write, play games and travel. My native languages are Rajasthani and Hindi. I speak fluent Tamil and use English professionally.",
  ],
  contact: "Looking for a website, a digital campaign or a video for your business? Tell me about your project and timeline.",
};

// WEB PROJECTS
// Copy one complete { ... }, block to add a project. Save its picture in work/.
// The home page, Work page, details and showreel all read the same list.

const projects = [
  {
    title: "Dr. S. Jeyakumar",
    category: "Academic portfolio",
    url: "https://professorjeyakumar.com/",
    image: "work/professor.jpg",
    description: "I brought Dr. Jeyakumar’s teaching, publications and research together so students can find his work in one place.",
  },
  {
    title: "Bajrang Narthanalaya",
    category: "Dance academy",
    url: "https://bajarangnarthanalaya.in/",
    image: "work/dance.jpg",
    description: "I built a site where families can meet the gurus, see performances and compare online and in-person Bharatanatyam classes.",
  },
  {
    title: "SRNM College",
    category: "College seminar · ICSBIGC 2026",
    url: "https://www.srnmcollegeca.in/",
    image: "work/college.jpg",
    description: "For my college’s Commerce (CA) department, I organised the conference theme, speaker profiles, fees and submission deadlines on one page.",
  },
  {
    title: "Sparefixer",
    category: "Automotive marketplace",
    url: "https://sparefixer.com/",
    image: "work/sparefixer.jpg",
    description: "I started Sparefixer with a question. If you know your bike model but not the part number, how do you find a replacement? I built a vehicle selector and a map for finding mechanics.",
  },
];

// EXPERIENCE

const experience = [
  {
    label: "Entrepreneurship",
    title: "Founder · Sparefixer",
    description: "I work on the catalogue, interface and startup pitch. My market research starts with how people service their vehicles and what makes finding a replacement part difficult.",
  },
  {
    label: "Travel",
    title: "Digital marketing intern · Airlinks",
    description: "I work on digital marketing for a travel company and explore how clearer itineraries and booking screens can help people plan a trip.",
  },
  {
    label: "Creative production",
    title: "Video & client work · 3fx.in",
    description: "I help plan promotional shoots, film performances, edit reels and coordinate live coverage. I also prepare quotes and keep clients updated on deliverables.",
  },
  {
    label: "Freelance",
    title: "Web development",
    description: "I turn client briefs into responsive websites, from a dance academy’s class information to a professor’s personal portfolio. I use GitHub and Vercel to manage and publish my work.",
  },
];

// EDUCATION AND TRAINING

const education = [
  {
    label: "June 2024 – May 2027 · Expected",
    title: "B.Com (Computer Applications)",
    description: "Sri S. Ramaswamy Naidu Memorial College, Sattur, Tamil Nadu.",
  },
  {
    label: "In progress",
    title: "Python full-stack development & AI",
    description: "Getin Technologies · Training in Python, web applications and artificial intelligence.",
  },
];

// CERTIFICATIONS

const certifications = [
  {
    title: "Graphic Design",
    description: "",
  },
  {
    title: "Digital Marketing",
    description: "",
  },
  {
    title: "Web Development",
    description: "Coursework in HTML, CSS, Python, C and relational database management systems.",
  },
  {
    title: "AI for Business Professionals",
    description: "Training in the use of AI for business tasks.",
  },
];

// SKILLS

const skills = [
  {
    label: "Development",
    title: "Frontend",
    description: "I build responsive layouts with HTML, CSS and JavaScript. I’m learning React through components, state, forms and routing with Vite.",
  },
  {
    label: "Data",
    title: "Programming & databases",
    description: "I use Python for small applications and have studied C, SQL and relational database design. I’m exploring REST APIs with Flask and SQLite.",
  },
  {
    label: "Location",
    title: "Mapping",
    description: "For Sparefixer I’m exploring browser GPS, Leaflet, OpenStreetMap and Overpass queries to surface nearby repair shops.",
  },
  {
    label: "Delivery",
    title: "Publishing & support",
    description: "I work with VS Code, Git, GitHub, Vercel, Cloudflare and custom domains. I also troubleshoot Windows and Android devices.",
  },
  {
    label: "Production",
    title: "Camera & editing",
    description: "I plan camera angles, shoot rehearsals and promotional clips, edit short videos and work with subtitles, sound effects and live streams.",
  },
  {
    label: "Business",
    title: "Digital marketing",
    description: "I write social media copy, plan promotional content and use SEO basics to help people find a business online. I also prepare customer surveys and project pitches.",
  },
];

// GOALS

const goals = [
  {
    label: "Product",
    title: "Test Sparefixer with drivers",
    description: "Use survey responses to decide which vehicle and part combinations to support first. Test whether people can find a compatible part without knowing its code.",
  },
  {
    label: "Engineering",
    title: "Build the backend",
    description: "Connect a React frontend to a Python API and a relational database. Start with a single part that fits several vehicles.",
  },
  {
    label: "Career",
    title: "Join a software team",
    description: "Complete my Python full-stack and AI training at Getin Technologies and pursue a junior developer role where I can work with other developers.",
  },
  {
    label: "Creative practice",
    title: "Tell better stories",
    description: "Experiment with sound design, pacing and camera movement so a short reel captures the energy of a live performance.",
  },
];

// OTHER PROJECTS

const otherProjects = [
  {
    label: "Travel prototype",
    title: "Airlinks",
    description: "A booking flow that puts the hotel, transport and route for each day of a trip together with visa assistance.",
  },
  {
    label: "Concept",
    title: "ChangePoint",
    description: "A pickup service for people who need smaller notes and coins. I designed a way to choose the denominations and check the total before visiting the shop.",
  },
  {
    label: "Python",
    title: "Student Grade Tracker",
    description: "A command-line program that turns marks into grades and stores student records in a file.",
  },
  {
    label: "Personal site",
    title: "This portfolio",
    description: "I built these pages with HTML, CSS and JavaScript. The images and fonts travel with the site, so you can open it offline.",
  },
];
