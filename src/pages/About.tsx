import Navbar from "../Components/Navbar";
import "../About.css";
import Sidebar from "../Components/Sidebar";
import Loader from "../Components/Loader";
import SkillCard from "../Components/SkillCard";

import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaPython,
} from "react-icons/fa";

import {
  SiTypescript,
  SiJavascript,
  SiCplusplus,
} from "react-icons/si";
import { useEffect, useState } from "react";

export default function About() {

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1200);
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="about-page">

      <Navbar />
      <Sidebar />

      <div className="about-container">

        <h1 className="about-heading">
          Know Who <span>I'm</span>
        </h1>

        <p className="about-text">

          Hi Everyone, I am
          <span> Rijul Raj </span>
          from
          <span> Delhi NCR, India.</span>

          <br />

          I am an undergraduate pursuing 
          B.tech in Computer Science Engineering <br />
          at Bennett University, Greater Noida.


        </p>

        <p className="about-subtext">
          Apart from coding, some other
          activities that I love to do!
        </p>

        <ul className="about-list">
          <li>Playing Games and Sports</li>
          <li>Reading Books</li>
          <li>Listening to Music</li>
        </ul>

      </div>

      <div className="skills-section">

        <h1 className="skills-heading">
            My <span>Skills</span>
        </h1>

        <div className="skills-container">

            <SkillCard
                icon={<FaReact />}
                name="React"
            />

            <SkillCard
                icon={<SiTypescript />}
                name="TypeScript"
            />

            <SkillCard
                icon={<SiJavascript />}
            name="JavaScript"
            />

            <SkillCard
                icon={<FaHtml5 />}
                name="HTML"
            />

            <SkillCard
                icon={<FaCss3Alt />}
                name="CSS"
            />

            <SkillCard
                icon={<SiCplusplus />}
                name="C++"
            />

            <SkillCard
                icon={<FaPython />}
                name="Python"
            />

        </div>

      </div>

    </div>
  );
}