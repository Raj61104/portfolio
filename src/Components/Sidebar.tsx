import {
  FaLinkedin,
  FaGithub,
  FaInstagram,
} from "react-icons/fa";

import { MdEmail } from "react-icons/md";
import { IoDocumentText } from "react-icons/io5";

const socialLinks = [
  {
    name: "LinkedIn",
    icon: <FaLinkedin />,
    color: "#0A66C2",
    link: "https://www.linkedin.com/in/rijulraj/",
  },
  {
    name: "GitHub",
    icon: <FaGithub />,
    color: "#333",
    link: "https://github.com/Raj61104",
  },
  {
    name: "Instagram",
    icon: <FaInstagram />,
    color: "#f59E0B",
    link: "https://www.instagram.com/rijul_raj06/",
  },
  {
    name: "Email",
    icon: <MdEmail />,
    color: "#369386",
    link: "mailto:rajrijul2574@gmail.com",
  },
  {
    name: "Resume",
    icon: <IoDocumentText />,
    color: "#888",
    link: "Rijul Raj Resume.pdf",
  },
];

const Sidebar = () => {
  return (
    <div className="sidebar">
      {socialLinks.map((item) => (
        <a
          href={item.link}
          className="icon-box"
          style={{ background: item.color }}
          target="_blank"
        >
          <span>{item.name}</span>
          {item.icon}
        </a>
      ))}
    </div>
  );
};

export default Sidebar;