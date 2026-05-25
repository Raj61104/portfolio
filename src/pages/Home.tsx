import Navbar from "../Components/Navbar";
import "../App.css";
import Sidebar from "../Components/Sidebar";
import "../CSS/Home.css";

import { useEffect, useState } from "react";

import Loader from "../Components/Loader";

export default function Home() {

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
    <div>

      <div className="home">
        <Navbar />
        <Sidebar />
      </div>

      <div className="hero-text">

        <h3 className="hello-text">
          Hi there!
        </h3>

        <h1 className="name">
          Rijul Raj
        </h1>

        <p className="intro">
          I'm a <span>Frontend developer</span> and a
          Fullstack developer <br />
          enthusiast. I like to learn new technologies
          and build amazing <br />
          stuff with it.
        </p>

        <button
          className="btn"
          onClick={() => window.open("/Rijul Raj Resume.pdf")}
        >
          My Resume
        </button>

        </div>

        <div className="intro-section">

            <h1 className="intro-heading">
                Let Me 
                <span> Introduce </span> 
                Myself
            </h1>

            <p className="intro-about">

                I started my journey in programming with curiosity and gradually
                <br />
                developed a strong interest in
                frontend and fullstack development.

                <br />
                <br />

                I am familiar with technologies like
                <br />
                <span> C++, JavaScript, TypeScript, React </span>
                <br />
                and modern web development concepts.

                <br />
                <br />

                My main interest lies in building
                <span> responsive,
                interactive, and user-friendly </span>
                <br />
                web applications while continuously 
                learning new technologies
                <br />
                and improving my development skills.

                <br />
                <br />

                Whenever possible, I enjoy creating projects 
                that help me explore <span> modern
                <br />
                frameworks, better UI design, and real-world 
                application</span> development.

            </p>

        </div>

    </div>
  );
}