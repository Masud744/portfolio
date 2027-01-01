/* Personal Portfolio Data for Shahriar Alom Masud */

// Website related settings
export const settings = {
  isSplash: true, // Enable personalized SAM signature splash screen
};

// SEO Related settings
export const seo = {
  title: "Shahriar Alom Masud | Embedded Systems & Edge AI Engineer",
  description:
    "Arduino Library Manager maintainer for SmartProv (v3.0.2). Undergraduate in IoT and Robotics Engineering at UFTB. Embedded firmware, FreeRTOS, KiCad PCB design, and edge AI.",
  og: {
    title: "Shahriar Alom Masud Portfolio",
    type: "website",
    url: "https://masud-hj9g.onrender.com/",
  },
};

// Home Page Greeting
export const greeting = {
  title: "Shahriar Alom Masud",
  logo_name: "Shahriar Alom Masud",
  nickname: "Embedded Software & IoT Engineer",
  subTitle: [
    "I build embedded systems and IoT products from microcontroller firmware and KiCad PCB design to FastAPI cloud backends. My work covers C, C++, FreeRTOS, OTA updates, MQTT over TLS, and edge AI.",
    "I maintain the SmartProv Wi-Fi library on the Arduino Library Manager and develop solar-powered sensor nodes for a UGC-funded research project.",
  ],
  resumeLink: "/assets/Shahriar_Alom_Masud_IoT_Resume.pdf",
  portfolio_repository: "https://github.com/Masud744/portfolio",
  githubProfile: "https://github.com/Masud744",
};

export const socialMediaLinks = [
  {
    name: "Github",
    link: "https://github.com/Masud744",
    fontAwesomeIcon: "fa-github",
    backgroundColor: "#181717",
  },
  {
    name: "LinkedIn",
    link: "https://www.linkedin.com/in/shahriar-alom-masud",
    fontAwesomeIcon: "fa-linkedin-in",
    backgroundColor: "#0077B5",
  },
  {
    name: "X",
    link: "https://x.com/MasudPlays74",
    fontAwesomeIcon: "fa-twitter",
    backgroundColor: "#000000",
  },
  {
    name: "ORCID",
    link: "https://orcid.org/0009-0002-5308-8272",
    fontAwesomeIcon: "fa-orcid",
    backgroundColor: "#A6CE39",
  },
  {
    name: "Gmail",
    link: "mailto:shahriar0002@std.uftb.ac.bd",
    fontAwesomeIcon: "fa-google",
    backgroundColor: "#D14836",
  },
  {
    name: "WhatsApp",
    link: "https://wa.me/8801740071118",
    fontAwesomeIcon: "fa-whatsapp",
    backgroundColor: "#25D366",
  },
  {
    name: "YouTube",
    link: "https://www.youtube.com/@ShahriarAlomMasud",
    fontAwesomeIcon: "fa-youtube",
    backgroundColor: "#FF0000",
  },
  {
    name: "Facebook",
    link: "https://www.facebook.com/share/17eXZPb3cR/",
    fontAwesomeIcon: "fa-facebook-f",
    backgroundColor: "#1877F2",
  },
  {
    name: "Instagram",
    link: "https://www.instagram.com/shahriar_alom_masud",
    fontAwesomeIcon: "fa-instagram",
    backgroundColor: "#E4405F",
  },
];

export const skills = {
  data: [
    {
      title: "Embedded Systems & Firmware Engineering",
      fileName: "FullStackImg",
      skills: [
        "⚡ Bare-metal C/C++ firmware, FreeRTOS deterministic task scheduling, and ESP32 dual-core architectures",
        "⚡ KiCad PCB design and power-path hardware (reverse-polarity protection, isolated 1S Li-ion charging, regulated 5 V and 3.3 V rails)",
        "⚡ Wireless sensor telemetry via LoRa (SX1278), MQTT over TLS, and Bluetooth Low Energy (BLE)",
        "⚡ Safe OTA firmware updates with SHA-256 validation, dual boot partition, and automated watchdog rollback",
        "⚡ Arduino Library Manager package SmartProv (v3.0.2) with NVS and EEPROM persistence, PROGMEM streaming (~16 KB RAM saved), and multi-network fallback",
      ],
      softwareSkills: [
        {
          skillName: "C/C++",
          fontAwesomeClassname: "fas fa-microchip",
          style: { color: "#00599C" },
        },
        {
          skillName: "ESP32",
          fontAwesomeClassname: "fas fa-memory",
          style: { color: "#E7352C" },
        },
        {
          skillName: "STM32",
          fontAwesomeClassname: "simple-icons:stmicroelectronics",
          style: { color: "#03234B" },
        },
        {
          skillName: "FreeRTOS",
          fontAwesomeClassname: "fas fa-cogs",
          style: { color: "#32CD32" },
        },
        {
          skillName: "PlatformIO",
          fontAwesomeClassname: "simple-icons:platformio",
          style: { color: "#F68212" },
        },
        {
          skillName: "ESP-IDF",
          fontAwesomeClassname: "fas fa-terminal",
          style: { color: "#E7352C" },
        },
        {
          skillName: "Arduino",
          fontAwesomeClassname: "fas fa-infinity",
          style: { color: "#00979D" },
        },
        {
          skillName: "Raspberry Pi",
          fontAwesomeClassname: "fab fa-raspberry-pi",
          style: { color: "#C51A4A" },
        },
        {
          skillName: "LoRa SX1278",
          fontAwesomeClassname: "fas fa-broadcast-tower",
          style: { color: "#FF6F00" },
        },
        {
          skillName: "Linux / UART / SPI",
          fontAwesomeClassname: "fab fa-linux",
          style: { color: "#FCC624" },
        },
      ],
    },
    {
      title: "Edge AI & Computer Vision",
      fileName: "DataScienceImg",
      skills: [
        "⚡ Real-time computer vision inference at 30–60 FPS using YOLOv8, MediaPipe (478 facial mesh landmarks), and OpenCV",
        "⚡ Model acceleration and edge optimization using ONNX Runtime, TensorRT, and 8-bit quantization",
        "⚡ Explainable AI (XAI) using TreeSHAP and Grad-CAM for clinical and agricultural decision transparency",
        "⚡ Multimodal AI sensor fusion combining camera streams with microclimate time-series telemetry",
      ],
      softwareSkills: [
        {
          skillName: "Python",
          fontAwesomeClassname: "fab fa-python",
          style: { color: "#3776AB" },
        },
        {
          skillName: "OpenCV",
          fontAwesomeClassname: "fas fa-eye",
          style: { color: "#5C3EE8" },
        },
        {
          skillName: "YOLOv8",
          fontAwesomeClassname: "fas fa-brain",
          style: { color: "#00F0FF" },
        },
        {
          skillName: "PyTorch",
          fontAwesomeClassname: "fas fa-fire",
          style: { color: "#EE4C2C" },
        },
        {
          skillName: "MediaPipe",
          fontAwesomeClassname: "fas fa-user-circle",
          style: { color: "#00C49F" },
        },
        {
          skillName: "ONNX Runtime",
          fontAwesomeClassname: "simple-icons:onnx",
          style: { color: "#005CED" },
        },
        {
          skillName: "FastAPI",
          fontAwesomeClassname: "fas fa-bolt",
          style: { color: "#009688" },
        },
      ],
    },
    {
      title: "Cloud IoT & Full-Stack Telemetry",
      fileName: "CloudInfraImg",
      skills: [
        "⚡ Asynchronous microservices and REST APIs using FastAPI, WebSockets, Azure, and Docker containerization",
        "⚡ Time-series data streaming and storage with InfluxDB Cloud, PostgreSQL, and Supabase",
        "⚡ Real-time monitoring dashboards and mobile apps built with React, Vite, Tailwind CSS, Flutter, and Dart",
        "⚡ Automated firmware compilation and releases using GitHub Actions CI/CD pipelines",
      ],
      softwareSkills: [
        {
          skillName: "Docker",
          fontAwesomeClassname: "fab fa-docker",
          style: { color: "#2496ED" },
        },
        {
          skillName: "MQTT",
          fontAwesomeClassname: "simple-icons:mqtt",
          style: { color: "#660066" },
        },
        {
          skillName: "WebSockets",
          fontAwesomeClassname: "fas fa-exchange-alt",
          style: { color: "#010101" },
        },
        {
          skillName: "PostgreSQL",
          fontAwesomeClassname: "fas fa-database",
          style: { color: "#336791" },
        },
        {
          skillName: "InfluxDB",
          fontAwesomeClassname: "fas fa-chart-line",
          style: { color: "#22ADF6" },
        },
        {
          skillName: "React",
          fontAwesomeClassname: "fab fa-react",
          style: { color: "#61DAFB" },
        },
        {
          skillName: "GitHub Actions",
          fontAwesomeClassname: "fab fa-github",
          style: { color: "#2088FF" },
        },
        {
          skillName: "n8n Automation",
          fontAwesomeClassname: "fas fa-project-diagram",
          style: { color: "#EA4B71" },
        },
      ],
    },
  ],
};

// Education Page
export const competitiveSites = {
  competitiveSites: [
    {
      siteName: "GitHub",
      iconifyClassname: "simple-icons:github",
      style: { color: "#181717" },
      profileLink: "https://github.com/Masud744",
    },
    {
      siteName: "Arduino",
      iconifyClassname: "simple-icons:arduino",
      style: { color: "#00979D" },
      profileLink: "https://docs.arduino.cc/libraries/smartprov/",
    },
    {
      siteName: "LinkedIn",
      iconifyClassname: "simple-icons:linkedin",
      style: { color: "#0077B5" },
      profileLink: "https://www.linkedin.com/in/shahriar-alom-masud",
    },
  ],
};

export const degrees = {
  degrees: [
    {
      title: "University of Frontier Technology, Bangladesh (UFTB)",
      subtitle: "B.Sc. (Engg.) in Internet of Things & Robotics Engineering",
      logo_path: "university_logo.png",
      alt_name: "UFTB",
      duration: "2023 - 2027 (Expected)",
      descriptions: [
        "Core Coursework: Embedded Systems, Microcontroller Interfacing, Real-Time Operating Systems (RTOS), Data Structures & Algorithms, and Robotics Kinematics.",
        "Hands-on laboratory training in C/C++ firmware development, sensor interfacing, and applied computer vision systems.",
      ],
      website_link: "https://uftb.ac.bd",
    },
    {
      title: "Nilphamari Government College",
      subtitle: "Higher Secondary Certificate (HSC) — Science",
      logo_path: "college_logo.png",
      alt_name: "NGC",
      duration: "2020 - 2022",
      descriptions: [
        "Completed Higher Secondary Certificate (HSC) from Science group with GPA 5.00 / 5.00.",
        "Major Subjects: Physics, Chemistry, Higher Mathematics, and Information & Communication Technology (ICT).",
      ],
      website_link: "https://ngc.edu.bd",
    },
    {
      title: "Collectorate Public School & College",
      subtitle: "Secondary School Certificate (SSC) — Science",
      logo_path: "school_logo.png",
      alt_name: "CPSC",
      duration: "2018 - 2020",
      descriptions: [
        "Completed Secondary School Certificate (SSC) from Science group with GPA 5.00 / 5.00.",
        "Developed a strong academic foundation in general science, mathematics, and analytical problem-solving.",
      ],
      website_link: "https://cpscnil.edu.bd",
    },
  ],
};

export const certifications = {
  certifications: [
    {
      title: "Official Arduino Library Manager Author (v3.0.2)",
      subtitle: "Arduino Library Registry • Published Apr 2026",
      skills: ["C++ Firmware", "NVS Flash", "SmartProv"],
      logo_path: "arduino_logo.png",
      certificate_link:
        "https://docs.arduino.cc/libraries/smartprov/",
      alt_name: "Arduino Registry",
      color_code: "#f8fafc",
    },
    {
      title: "Quarterfinalist, Mini RoboSoccer Segment",
      subtitle: "National Robotics Championship (NRC) 2025 • BUBT",
      skills: ["Autonomous & RC Robots", "RoboSoccer"],
      logo_path: "nrc_logo.png",
      certificate_link: "https://nationalroboticschampionship.org",
      alt_name: "National Robotics Championship (NRC)",
      color_code: "#f8fafc",
    },
    {
      title: "Certificate of Appreciation — RoboFusion 1.0",
      subtitle: "Executive Member, UFTB Robotics Club • Issued 2026",
      skills: ["Event Management", "Robo Soccer Coordination"],
      logo_path: "robofusion_logo.png",
      certificate_file:
        "/certificates/RoboFusion_Appreciation_Certificate.pdf",
      certificate_link:
        "/certificates/RoboFusion_Appreciation_Certificate.pdf",
      alt_name: "WALTON Presents ROBOFUSION 1.0",
      color_code: "#f8fafc",
    },
    {
      title: "Head of Membership Development",
      subtitle: "Executive Committee (2025-26), UFTB Robotics Club • 2025-2026",
      skills: ["Leadership", "Technical Mentorship", "Robotics"],
      logo_path: "uftb_robotics_club_badge.png",
      certificate_file: "/certificates/head_membership_uftb.jpg",
      certificate_link: "/certificates/head_membership_uftb.jpg",
      alt_name: "UFTB Robotics Club Executive Committee",
      color_code: "#f8fafc",
    },
    {
      title: "Introduction to Generative AI",
      subtitle: "Google Cloud Skills Boost • Issued Dec 2024",
      credential_id: "13320213",
      logo_path: "gcp_logo.png",
      certificate_link: "https://www.cloudskillsboost.google/public_profiles/13320213",
      alt_name: "Google Cloud Skills Boost",
      color_code: "#f8fafc",
    },
    {
      title: "What Is Generative AI?",
      subtitle: "LinkedIn Learning • Issued Dec 2024",
      skills: ["Generative AI", "Generative AI Tools", "Artificial Intelligence (AI)"],
      logo_path: "linkedin_learning_logo.png",
      certificate_link:
        "https://www.linkedin.com/learning/certificates/ef17f40a3f28a334beb05701b757c05a01d936600c9417df495a9dd034e92922?trk=share_certificate",
      alt_name: "LinkedIn Learning - What Is Generative AI?",
      color_code: "#f8fafc",
    },
    {
      title: "Introduction to IoT",
      subtitle: "Simplilearn • Issued Jan 2024",
      credential_id: "6274416",
      logo_path: "simplilearn_logo.png",
      certificate_file: "/certificates/Iot.Simplilearn Certificate.pdf",
      certificate_link: "/certificates/Iot.Simplilearn Certificate.pdf",
      alt_name: "Simplilearn Introduction to IoT",
      color_code: "#f8fafc",
    },
    {
      title: "HTML, CSS, Java, & JavaScript: Full Stack Programming Course",
      subtitle: "Udemy • Issued Dec 2025",
      logo_path: "udemy_logo.png",
      certificate_link: "https://www.udemy.com/certificate/UC-167995085/",
      alt_name: "Udemy Full Stack Course",
      color_code: "#f8fafc",
    },
    {
      title: "Cyber Security Webinar",
      subtitle: "Team Matrix - Elite Hackers • Issued Mar 2024",
      credential_id: "W00527",
      skills: ["Cybersecurity", "Basic Foundations"],
      logo_path: "team_matrix_logo.png",
      certificate_file: "/certificates/team_matrix_cybersecurity.png",
      certificate_link: "/certificates/team_matrix_cybersecurity.png",
      alt_name: "Team Matrix Elite Hackers",
      color_code: "#f8fafc",
    },
    {
      title: "Introduction to Data Analytics",
      subtitle: "Bohubrihi • Issued Mar 2024",
      credential_id: "65fdf49c2958c1e34240e45b",
      skills: ["Data Analytics", "Data Preprocessing"],
      logo_path: "bohubrihi_logo.png",
      certificate_file: "/certificates/Data Analyst bohubrihi.pdf",
      certificate_link: "/certificates/Data Analyst bohubrihi.pdf",
      alt_name: "Bohubrihi Data Analytics",
      color_code: "#f8fafc",
    },
    {
      title: "Job Ready: Intermediate",
      subtitle: "Wadhwani Foundation • Issued Nov 2023",
      credential_id: "654b9e92196de8ddecf1d475",
      skills: ["Teamwork", "Digital Literacy", "Employability"],
      logo_path: "wadhwani_logo.png",
      certificate_file:
        "/certificates/Wadhwani Foundation Certificate - 654b9e92196de8ddecf1d475.pdf",
      certificate_link:
        "/certificates/Wadhwani Foundation Certificate - 654b9e92196de8ddecf1d475.pdf",
      alt_name: "Wadhwani Foundation Job Ready",
      color_code: "#f8fafc",
    },
    {
      title: "Digital Literacy For Youth",
      subtitle: "ICT Division, Bangladesh • Issued Oct 2023",
      skills: ["Digital Literacy"],
      logo_path: "ict_logo.png",
      certificate_file: "/certificates/Digital Youth.shahriar_alom_masud.pdf",
      certificate_link: "/certificates/Digital Youth.shahriar_alom_masud.pdf",
      alt_name: "ICT Division Digital Literacy",
      color_code: "#f8fafc",
    },
    {
      title: "Ambassador (Nilphamari District)",
      subtitle: "ICT Olympiad Bangladesh • Issued 2023",
      skills: ["Youth Outreach", "STEM Promotion"],
      logo_path: "ict_logo.png",
      certificate_link: "https://ictolympiadbd.com/",
      alt_name: "ICT Olympiad Bangladesh",
      color_code: "#f8fafc",
    },
    {
      title: "Effective Leadership",
      subtitle: "HP LIFE • Issued Oct 2024",
      skills: ["Leadership"],
      logo_path: "hp_logo.png",
      certificate_link: "https://www.life-global.org/",
      alt_name: "HP LIFE Effective Leadership",
      color_code: "#f8fafc",
    },
    {
      title: "Ambassador Badge",
      subtitle: "HP LIFE • Issued Oct 2024",
      logo_path: "hp_logo.png",
      certificate_link: "https://www.life-global.org/",
      alt_name: "HP LIFE Ambassador Badge",
      color_code: "#f8fafc",
    },
  ],
};

// Experience Page
export const experience = {
  title: "Experience",
  subtitle: "Research, Open Source & Training",
  description:
    "Active AI-IoT research at UFTB, open-source ESP32 library maintenance on the Arduino Library Manager, and specialized technical training.",
  header_image_path: "experience.svg",
  sections: [
    {
      title: "Research & Open Source",
      experiences: [
        {
          title: "Research Assistant (AI and IoT Systems)",
          company: "University of Frontier Technology, Bangladesh",
          company_url: "https://uftb.ac.bd",
          logo_path: "university_logo.png",
          duration: "Nov 2026 – Present",
          location: "Kaliakoir, Gazipur, Bangladesh",
          description:
            "UGC-Funded Project: \"An AI-IoT Integrated Framework for Medicinal Plant Disease Detection and Environmental Data Monitoring\" (FY 2026–27).\n• Building a solar-powered ESP32-S3 sensor node monitoring 5 parameters (air temperature, humidity, leaf wetness, soil moisture, light) with offline MicroSD logging and MQTT over TLS.\n• Implementing Random Forest and SHAP risk prediction alongside YOLOv8 and Grad-CAM leaf detection, plus a Bengali LLM assistant for organic treatment guidance.\n• Developing the FastAPI backend, Supabase (PostgreSQL) data pipeline, and Flutter app for live monitoring and alerts.",
          color: "#0ea5e9",
        },
        {
          title: "Open Source Developer | SmartProv (v3.0.2)",
          company: "Official Arduino Library Registry",
          company_url: "https://docs.arduino.cc/libraries/smartprov/",
          logo_path: "arduino_logo.png",
          duration: "Apr 2026 – Present",
          location: "Open Source / Global",
          description:
            "• Authored and published SmartProv (v3.0.2) on the Arduino Library Manager, a captive-portal Wi-Fi provisioning library for the ESP32 family (S2, S3, C2, C3, C6) and ESP8266 with dynamic config fields and mDNS.\n• Built a non-blocking state machine with PROGMEM response streaming (saves ~16 KB RAM), fallback across up to 3 saved networks, and an onWrongPassword callback for immediate re-provisioning.\n• Implemented persistent NVS and EEPROM storage with 150 ms debounced hardware reset and ESP-IDF Wi-Fi driver cache flush (WiFi.disconnect(true, true)) to prevent ghost reconnections.",
          color: "#00979D",
        },
      ],
    },
    {
      title: "Training",
      experiences: [
        {
          title: "AI for Immersive Technology (BDSET)",
          company: "Bangladesh Hi-Tech Park Authority (BDSET)",
          company_url: "https://bdset.gov.bd/",
          logo_path: "ict_logo.png",
          duration: "Oct 2025 – Present",
          location: "Kaliakoir Hi-Tech Park, Gazipur",
          description:
            "• Gaining hands-on experience in AI/ML, deep learning, and immersive technologies (AR, VR, MR, and XR).\n• Building applied edge AI and computer vision prototypes.",
          color: "#0284c7",
        },
      ],
    },
  ],
};

// Projects Page
export const projectsHeader = {
  title: "Projects",
  description:
    "Flagship engineering achievements bridging bare-metal hardware, FreeRTOS, edge AI, and full-stack cloud telemetry.",
  avatar_image_path: "projects_image.svg",
};

export const publicationsHeader = {
  title: "Publications",
  description: "",
};

export const publications = {
  data: [],
};

// Contact Page
export const contactPageData = {
  contactSection: {
    title: "Reach Out to Me! 📬",
    profile_image_path: "masud_vector_portrait.png",
    description:
      "I am available on almost every platform. Drop me a message anytime, and I'll get back to you within 24 hours! I’d love to help or collaborate on IoT Architecture, Embedded Firmware, TinyML / Edge AI, and Hardware-to-Cloud telemetry systems.",
  },
  blogSection: {
    title: "Articles & Engineering Insights",
    subtitle:
      "Sharing technical deep dives on ESP32 firmware, FreeRTOS multitasking, and high-performance Edge AI pipelines.",
    link: "https://github.com/Masud744",
    avatar_image_path: "blogs_image.svg",
  },
  addressSection: {
    title: "Address & Location",
    subtitle: "UFTB Boys Hostel, Kaliakair, Gazipur, Bangladesh",
    locality: "Kaliakair",
    country: "Bangladesh",
    region: "Gazipur",
    postalCode: "1750",
    streetAddress: "UFTB Boys Hostel, Kaliakair, Gazipur",
    avatar_image_path: "address_image.svg",
    location_map_link: "https://www.google.com/maps/search/?api=1&query=UFTB+Boys+Hostel,+Kaliakair,+Gazipur",
  },
  phoneSection: {
    title: "Direct Telemetry Contact",
    subtitle: "+880 1740 071118",
  },
};

// About Section Data (Engineering Profile)
export const aboutSection = {
  title: "About Me",
  subtitle: "Embedded Software & IoT Engineer",
  paragraphs: [
    "I build embedded systems and IoT products from microcontroller firmware and KiCad PCB design to FastAPI cloud backends. My work covers C, C++, FreeRTOS, OTA updates, MQTT over TLS, and edge AI.",
    "I maintain the SmartProv Wi-Fi library on the Arduino Library Manager and develop solar-powered sensor nodes for a UGC-funded research project.",
  ],
  pillars: [
    {
      id: "01",
      icon: "cpu",
      title: "Embedded Firmware & RTOS",
      focus: "Microcontroller Architecture & Power-Path Hardware",
      points: [
        "C/C++ firmware development on ESP32, ESP8266, and STM32 platforms.",
        "KiCad PCB design and power-path schematics with LTspice transient simulation.",
        "Real-time task scheduling, synchronization, and ISR handling with FreeRTOS.",
        "Dual-partition OTA firmware updates with CRC32 verification and flash rollback.",
        "Bus interfacing over UART, SPI, I2C, and non-volatile memory management (NVS, EEPROM).",
      ],
      tags: ["C/C++", "FreeRTOS", "ESP32", "STM32", "KiCad PCB", "OTA Updates", "NVS Flash"],
    },
    {
      id: "02",
      icon: "eye",
      title: "Edge AI & Computer Vision",
      focus: "Applied Vision & Explainable AI",
      points: [
        "Real-time object detection and facial landmark tracking using YOLOv8, MediaPipe, and OpenCV.",
        "Quantized model deployment (TinyML, ONNX Runtime) optimized for edge hardware.",
        "Model interpretability and feature attribution using Grad-CAM heatmaps and TreeSHAP.",
      ],
      tags: ["Python", "OpenCV", "YOLOv8", "MediaPipe", "TinyML", "ONNX"],
    },
    {
      id: "03",
      icon: "wifi",
      title: "Wireless Telemetry & IoT",
      focus: "Sensor Networks & Cloud Telemetry",
      points: [
        "Long-range sensor telemetry using LoRa (SX1278) and encrypted MQTT over TLS messaging.",
        "Backend API services and real-time streaming using FastAPI, Azure, and WebSockets.",
        "Time-series sensor logging, dashboards, and mobile apps with InfluxDB, Supabase, React, and Flutter.",
      ],
      tags: ["LoRa SX1278", "MQTT / TLS", "FastAPI", "Supabase", "Azure", "InfluxDB", "Flutter"],
    },
  ],
};

// Activities, Competitions & Leadership Data
export const activitiesSection = {
  title: "Activities",
  subtitle: "Competitions, Leadership & Community",
  description:
    "National and international innovation competitions, university robotics leadership, volunteering, and campus community roles.",
  competitions: [
    {
      title: "WORTEC 2027 (World Technova STEM TVET Competition)",
      rank: "Qualified · Upcoming",
      rankDetail: "International",
      rankType: "international",
      date: "Feb 1, 2027",
      location: "IYC, Kuala Lumpur, Malaysia",
      project: "Smart Solar-Grid Energy Manager",
      team: "PLAN B",
      role: "Team Leader",
      teammates: "Shihab",
      image: "wortec_logo.png",
      image_bg: "#ffffff",
    },
    {
      title: "IRE Innovation Summit 2026",
      rank: "4th Place",
      rankDetail: "30 teams, 64 participants",
      rankType: "podium",
      date: "Dec 31, 2026",
      location: "Dept. of IRE, UFTB",
      project: "Smart Solar-Grid Energy Manager",
      team: "PLAN B",
      role: "Team Leader",
      teammates: "Shihab",
      image: "university_logo.png",
      image_bg: "#ffffff",
    },
    {
      title: "BRAC Frugal Innovation",
      rank: "Round 2 Qualified",
      rankDetail: "Next Round: Jan 20, 2027",
      rankType: "qualified",
      date: "Ongoing",
      location: "Climate Adaptation for Agriculture & Livelihood",
      project:
        "Dana-Rokkha: Climate-Synchronized Post-Harvest Paddy Drying and Moisture Decision Engine",
      team: "Team_nullify",
      role: "Team Leader",
      teammates: "Sufian, Rafi, Sajid",
      image: "brac_frugal_logo.png",
      image_bg: "#ffffff",
    },
    {
      title: "FastRoboX 1.0 (National Robotics Competition)",
      rank: "Finalist",
      rankDetail: "IoT Hackathon",
      rankType: "finalist",
      date: "Nov 14, 2026",
      location: "BUBT, Mirpur, Dhaka",
      project: "FastRobox Smart Classroom",
      team: "UFTB-VORQEN",
      role: "Team Leader",
      teammates: "Shibli, Shihab, Rafi, Sufian",
      image: "fastrobox_logo.png",
      image_bg: "#0b1120",
    },
    {
      title: "ImpactX: UFTB Innovation Challenge",
      rank: "Finalist",
      rankDetail: "Innovation Challenge",
      rankType: "finalist",
      date: "May 16, 2026",
      location: "UFTB STEAM Club",
      project:
        "Autonomous IoT Aquaculture Boat for Precision Pond Monitoring",
      team: "PLAN B",
      role: "Team Leader",
      teammates: "Shibli, Shihab, Rahat",
      image: "uftb_steam_club.jpg",
      image_bg: "#ffffff",
    },
    {
      title: "ICT Olympiad 2026",
      rank: "Semifinalist",
      rankDetail: "",
      rankType: "semifinalist",
      date: "Apr 9, 2026",
      location: "ICT Olympiad Bangladesh",
      image: "ictob_logo.png",
      image_bg: "#ffffff",
    },
    {
      title: "National Robotics Championship (NRC) 2025",
      rank: "Quarterfinalist",
      rankDetail: "Mini RoboSoccer",
      rankType: "quarterfinalist",
      date: "Feb 7, 2025",
      location: "BUBT, Mirpur, Dhaka",
      team: "Algo77",
      role: "Team Leader",
      teammates: "Udoy, Shadikur",
      image: "nrc_logo.png",
      image_bg: "#ffffff",
    },
  ],
  participations: [
    {
      title: "ZRF Science Fair 2026",
      status: "Participant",
      date: "Dec 23, 2026",
      organizer: "Ziaur Rahman Foundation",
      detail:
        "Engineering & Innovation (Energy subsection), 300+ participants. Team Leader.",
      project: "Smart Solar-Grid Energy Manager",
      image: "zrf_logo.png",
      image_bg: "#ffffff",
    },
    {
      title: "EATL Innovation Hub Startup Pitch Contest",
      status: "Ongoing",
      date: "Jan 2027",
      organizer: "EATL Innovation Hub",
      detail: "Team PLAN B (Leader). Teammates: Shibli, Shihab.",
      project:
        "SteamPulse: Non-Invasive Wireless Steam-Trap Health and Gas-Loss Monitoring Mesh",
      image: "eatl_ih_logo.png",
      image_bg: "#ffffff",
    },
  ],
  activities: [
    {
      role: "Robo Soccer Segment Leader",
      organization: "WALTON Presents RoboFusion 1.0 — UFTB Robotics Club",
      duration: "Aug 2026",
      location: "Kaliakoir Hi-Tech Park, Gazipur",
      image: "robofusion_segment_organizer.jpg",
      image_bg: "#ffffff",
      image_fit: "contain",
      banner: "robofusion_banner.jpg",
      description:
        "Led and coordinated the Robo Soccer segment, overseeing 20 participating inter-university teams, arena technical setups, wireless frequency allocations, and tournament execution.",
    },
    {
      role: "Head of Membership Development",
      organization: "UFTB Robotics Club",
      duration: "Oct 2025 — Dec 2026",
      location: "UFTB, Gazipur",
      image: "uftb_robotics_club.jpg",
      image_bg: "#ffffff",
      image_fit: "contain",
      description:
        "Organized hands-on technical workshops on microcontroller interfacing, C/C++ firmware debugging, and sensor-to-cloud telemetry for 60+ junior engineering students.",
    },
    {
      role: "Organizational Secretary",
      organization: "Rangpur Divisional Students' Welfare Association, UFTB",
      duration: "Sep 2026 — Present",
      location: "UFTB, Bangladesh",
      image: "rangpur_welfare_association.png",
      image_bg: "#ffffff",
      image_fit: "contain",
      description:
        "Facilitate student networking, academic guidance, and welfare initiatives among engineering undergraduates from Rangpur division.",
    },
    {
      role: "Treasurer",
      organization: "Badhon — University of Frontier Technology Unit",
      duration: "Feb 2026 — Present",
      location: "UFTB Unit",
      image: "badhon_uftb.png",
      image_bg: "#ffffff",
      image_fit: "contain",
      description:
        "Managed financial records, budget allocations, and logistic planning for voluntary campus blood donation drives.",
    },
  ],
  campusRoles: [
    {
      role: "Advisor",
      organization: "UFTB Project Archive: An Open Students Community",
      duration: "Ongoing",
      image: "uftb_project_archive.jpg",
      image_bg: "#050b18",
      image_fit: "contain",
      description:
        "Serves as an advisor for UFTB Project Archive: An Open Students Community.",
    },
    {
      role: "Class Representative (CR)",
      organization: "IRE 5th Batch (প্রান্তর‘০৫), UFTB",
      duration: "1st – 4th Semester",
      image: "ire_batch_cr_prantor05.jpg",
      image_bg: "#f8fafc",
      image_fit: "cover",
      description:
        "Served as class representative coordinating academic schedules, faculty communication, and batch updates across the first four semesters.",
    },
    {
      role: "Admission Test Volunteer",
      organization: "GST Admission Test, UFTB",
      duration: "2024–25 & 2025–26",
      image: "university_logo.png",
      image_bg: "#ffffff",
      image_fit: "contain",
      description:
        "Supported exam-day logistics, venue guidance, and candidate assistance during the GST university admission tests.",
    },
  ],
  athletics: [
    {
      role: "Batch Football Team Captain",
      organization: "UFTB 5th Batch (প্রান্তর‘০৫)",
      duration: "Captain",
      image: "football_captain_prantor05.jpg",
      image_bg: "#f8fafc",
      image_fit: "cover",
      description:
        "Captained the UFTB 5th Batch (প্রান্তর‘০৫) football team across campus matches and tournaments.",
    },
    {
      role: "Inter-Department Football Player",
      organization: "Dept. of IRE, UFTB",
      duration: "Player",
      image: "ire_sports_team.jpg",
      image_bg: "#f8fafc",
      image_fit: "cover",
      description:
        "Represented the Department of IRE as a player in inter-department football competitions.",
    },
    {
      role: "Inter-Department Cricket Player",
      organization: "Dept. of IRE, UFTB",
      duration: "Player",
      image: "ire_cricket_team.jpg",
      image_bg: "#e8eef5",
      image_fit: "contain",
      description:
        "Represented the Department of IRE as a player in inter-department cricket competitions.",
    },
  ],
  memberships: [
    {
      role: "Member",
      organization: "University of Frontier Technology, Bangladesh",
      title: "UFTB AI Community",
      duration: "Member",
      image: "uftb_ai_community.jpg",
      image_bg: "#008a8e",
      image_fit: "contain",
      description:
        "Active member of the UFTB AI Community at University of Frontier Technology, Bangladesh.",
    },
    {
      role: "Member",
      organization: "University of Frontier Technology, Bangladesh",
      title: "UFTB Sports Club",
      duration: "Member",
      image: "uftb_sports_club.jpg",
      image_bg: "#ffffff",
      image_fit: "contain",
      description:
        "Active member of the UFTB Sports Club at University of Frontier Technology, Bangladesh.",
    },
    {
      role: "Member",
      organization: "University of Frontier Technology, Bangladesh",
      title: "UFTB Math Squad",
      duration: "Member",
      image: "uftb_math_squad.jpg",
      image_bg: "#ffffff",
      image_fit: "contain",
      description:
        "Active member of the UFTB Math Squad at University of Frontier Technology, Bangladesh.",
    },
  ],
};

// Testimonials Section Data
export const testimonialsSection = {
  title: "What People Say",
  testimonials: [
    {
      badge: "ACADEMIC SUPERVISOR",
      quote:
        "Masud has consistently shown a strong grasp of embedded hardware and firmware design throughout his capstone project. He works independently, takes technical feedback seriously, and approaches system integration with great discipline. It has been a pleasure supervising his academic work.",
      name: "Farzana Akter",
      role: "Assistant Professor, Dept. of IoT & Robotics Engineering, UFTB",
    },
    {
      badge: "BATCH ADVISOR",
      quote:
        "As his batch advisor in the IRE department, I have closely observed Masud’s academic progress and technical curiosity. He is sincere in his coursework, excels in hands-on lab sessions, and frequently takes the initiative to explore beyond the syllabus. He is a dedicated student with a very promising future in embedded systems.",
      name: "Mahir Mahbub",
      role: "Lecturer, Dept. of IoT & Robotics Engineering, UFTB",
    },
    {
      badge: "LEADERSHIP PEER",
      quote:
        "Masud is one of the most dependable members of our executive committee. When we organized RoboFusion 1.0, he took full responsibility for the Robo Soccer segment and managed the arena setup and team coordination smoothly. You can always count on him to deliver under tight schedules.",
      name: "Mursalin Misat",
      role: "President, UFTB Robotics Club",
    },
    {
      badge: "PROJECT COLLABORATOR",
      quote:
        "Having collaborated with Masud on multiple IoT and robotics projects, I really appreciate his focus on writing clean, modular C++ code. Whenever we ran into tricky hardware bugs or sensor communication issues in the lab, he was always the one to patiently trace the signals and fix the root cause.",
      name: "Shihab Sarkar",
      role: "Undergraduate Researcher, Dept. of IoT & Robotics Engineering, UFTB",
    },
  ],
};

