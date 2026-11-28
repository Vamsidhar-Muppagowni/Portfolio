export const profile = {
  name: "Vamsidhar Muppagowni",
  email: "vamsimuppagowni@gmail.com",
  github: "https://github.com/Vamsidhar-Muppagowni",
  linkedin: "https://www.linkedin.com/in/vamsidhar-muppagowni-723797382",
  resume: "/Vamsidhar_Muppagowni_Resume.pdf",
};

type Project = {
  id: string;
  title: string;
  field: string;
  description: string;
  stack: string[];
  github: string;
  image: string;
  imageAlt: string;
  visualLabel: string;
  caseStudy?: string;
};

export const v2xProject: Project = {
  id: "v2x",
  title: "Edge-Based V2X Protocol",
  field: "Edge Computing",
  description: "A traffic simulation for emergency response. An edge node selects an ambulance based on readiness, distance, and congestion while nearby traffic is rerouted around the incident.",
  stack: ["Python", "SUMO", "TraCI", "Genetic Algorithms"],
  github: "https://github.com/23CSE362-edge-computing-2025-26-odd/capstone-project-12_powerrangers",
  image: "/assets/projects/sumo-simulation.webp",
  imageAlt: "SUMO simulation showing a four-block road network with vehicles and marked points of interest",
  visualLabel: "SUMO simulation",
  caseStudy: "/projects/edge-based-v2x",
};

export const projects: Project[] = [
  {
    id: "visionplate",
    title: "VisionPlate ANPR",
    field: "Computer Vision",
    description: "Recognizes Indian number plates in images and video. YOLOv8 locates the plate, EasyOCR reads it, and a React app displays the annotated output and format validation.",
    stack: ["YOLOv8", "OpenCV", "EasyOCR", "FastAPI", "React"],
    github: "https://github.com/Vamsidhar-Muppagowni/VisionPlate_ANPR",
    image: "/assets/projects/visionplate.webp",
    imageAlt: "Illustration of a car photographed from behind for number plate recognition",
    visualLabel: "Project illustration",
  },
  {
    id: "marketplace",
    title: "Farmer Marketplace & Decision Support",
    field: "Full-Stack & Applied ML",
    description: "A multilingual mobile platform that connects Indian farmers with buyers. It supports real-time bidding, crop price forecasts, and access via voice, SMS, and IVR.",
    stack: ["React Native", "Node.js", "PostgreSQL", "LSTM", "Prophet"],
    github: "https://github.com/Vamsidhar-Muppagowni/M-5",
    image: "/assets/projects/marketplace.webp",
    imageAlt: "Illustration of a farmer using a phone beside a crate of produce",
    visualLabel: "Project illustration",
  },
  v2xProject,
];

export const skills = [
  { group: "Languages", items: "Python, Java, C, SQL, Haskell" },
  { group: "Web & Mobile", items: "React, React Native, Node.js, Express, Flask, FastAPI, PostgreSQL" },
  { group: "AI & Data", items: "YOLOv8, OpenCV, EasyOCR, PyTorch, TensorFlow, scikit-learn, LSTM, Prophet" },
  { group: "Tools", items: "Git, AWS, SUMO, Webots, Wireshark" },
];

export const certification = {
  title: "Data Science for Engineers",
  issuer: "NPTEL Elite · IIT Madras · 2025",
  url: "https://drive.google.com/file/d/1em0DXMvJRJ9ADa6QAEZMx0RVHnL8JlaI/view?usp=sharing",
};
