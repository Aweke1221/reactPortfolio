import { FaReact, FaNodeJs, FaPython, FaGitAlt } from "react-icons/fa";
import { SiJavascript, SiTailwindcss, SiMongodb, SiFlutter, SiDart, SiFirebase } from "react-icons/si";

export const skillsData = [
  {
    category: "Web Development",
    skills: [
      { name: "React.js", icon: <FaReact /> },
      { name: "JavaScript", icon: <SiJavascript /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss /> },
      { name: "Node.js", icon: <FaNodeJs /> },
    ],
  },
  {
    category: "Mobile App Dev",
    skills: [
      { name: "Flutter", icon: <SiFlutter /> },
      { name: "Dart", icon: <SiDart /> },
      { name: "React Native", icon: <FaReact /> },
    ],
  },
  {
    category: "Tools & Backend",
    skills: [
      { name: "Git & GitHub", icon: <FaGitAlt /> },
      { name: "Python", icon: <FaPython /> },
      { name: "Firebase", icon: <SiFirebase /> },
      { name: "MongoDB", icon: <SiMongodb /> },
    ],
  },
];