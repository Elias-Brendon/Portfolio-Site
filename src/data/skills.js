// Skill categories shown in the Skills section.
// `icon` keys map to lucide-react export names, resolved dynamically in Skills.jsx.

const skills = [
  {
    id: "embedded",
    label: "Embedded Systems",
    skills: [
      { id: "esp32", name: "ESP32 / ESP32-S3", icon: "Cpu" },
      { id: "freertos", name: "FreeRTOS", icon: "Layers" },
      { id: "embedded-c", name: "Embedded C/C++", icon: "Code2" },
      { id: "arduino", name: "Arduino", icon: "CircuitBoard" },
      { id: "plc", name: "PLC / Ladder Logic", icon: "Workflow" },
    ],
  },
  {
    id: "robotics",
    label: "Robotics & Automation",
    skills: [
      { id: "kinematics", name: "Robot Kinematics", icon: "Move3d" },
      { id: "industrial-robots", name: "Industrial Robot Programming", icon: "Bot" },
      { id: "sensors", name: "Sensors & Control Logic", icon: "Radar" },
      { id: "hmi", name: "HMI Design", icon: "MonitorSmartphone" },
    ],
  },
  {
    id: "vision",
    label: "AI & Computer Vision",
    skills: [
      { id: "yolo", name: "YOLO / RT-DETR", icon: "ScanEye" },
      { id: "opencv", name: "Computer Vision", icon: "Camera" },
      { id: "python", name: "Python", icon: "Terminal" },
      { id: "matlab", name: "MATLAB", icon: "Sigma" },
    ],
  },
  {
    id: "design",
    label: "CAD & Product Design",
    skills: [
      { id: "solidworks", name: "SolidWorks", icon: "Box" },
      { id: "figma", name: "Figma", icon: "Figma" },
      { id: "lvgl", name: "LVGL UI", icon: "LayoutTemplate" },
      { id: "prototyping", name: "Rapid Prototyping", icon: "Hammer" },
    ],
  },
];

export default skills;
