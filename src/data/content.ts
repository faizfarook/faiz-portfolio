export const hero = {
  name: "Faiz Farook",
  tagline: "Embedded & Edge-AI Systems Engineer",
  sub: "I build intelligent real-world systems at the intersection of C/C++, Linux, sensors, robotics, and on-device ML."
};

export const links = {
  email: "mailto:your.email@example.com",
  github: "https://github.com/yourhandle",
  linkedin: "https://www.linkedin.com/in/yourhandle",
  resume_swe: "/Faiz_Farook_SWE_Resume.pdf",
  resume_emb: "/Faiz_Farook_Embedded_Resume.pdf"
};

export const skills = {
  systems: ["C/C++", "Embedded Linux", "UART/I2C/SPI", "CAN", "RTOS basics"],
  ai: ["OpenCV", "TensorFlow Lite", "ONNX Runtime", "ROS2 (learning)"],
  soft: ["Python", "FastAPI", "Docker", "GitHub Actions"]
};

export type Project = {
  title: string; blurb: string; stack: string[];
  href?: string; repo?: string; status?: "Live" | "WIP";
};

export const projects: Project[] = [
  {
    title: "Edge Vision Robot",
    blurb: "Pi/Jetson + camera tracking with low-latency control. Real-time CV pipeline controlling motion.",
    stack: ["C++", "Python", "OpenCV", "Raspberry Pi"],
    repo: "https://github.com/yourhandle/edge-vision-robot",
    status: "WIP"
  },
  {
    title: "TinyML Gesture Device",
    blurb: "Nano/ESP32 sensor gestures -> on-device classification with TFLite Micro.",
    stack: ["C", "TFLite Micro", "IMU"],
    repo: "https://github.com/yourhandle/tinyml-gesture",
    status: "WIP"
  },
  {
    title: "CAN Bus Sniffer & Dashboard",
    blurb: "OBD-II decode, message arbitration insights, live telemetry UI.",
    stack: ["C++", "Python", "CAN", "OBD-II"],
    repo: "https://github.com/yourhandle/can-sniffer",
    status: "WIP"
  }
];

export const experience = [
  {
    role: "Autonomous Systems — Perception (Student Team)",
    time: "2025",
    bullets: [
      "Prototyped CV pipeline (OpenCV) for lane/feature detection; integrated control signals to motion node.",
      "Built sensor interface modules (I2C/UART) and logging utilities for training data."
    ]
  },
  {
    role: "Software Projects (Personal)",
    time: "Ongoing",
    bullets: [
      "FastAPI microservices + Docker for data pipelines and device telemetry.",
      "CI/CD with GitHub Actions; reproducible deploys."
    ]
  }
];
