import Navbar from "../Components/Navbar";
import Sidebar from "../Components/Sidebar";
import ProjectCard from "../Components/Projectcard";
import { useEffect, useState } from "react";
import Loader from "../Components/Loader";

import "../App.css";

export default function Work() {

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
    <div className="work-page">

      <Navbar />
      <Sidebar />

      <div className="work-heading">

        <h1>
          My Recent <span>Works</span>
        </h1>

        <p>
          Here are a few projects I have worked on.
        </p>

      </div>

      <div className="projects-container">

        <ProjectCard
          title="ToDo App"
          image="/ToDo.png"
          description="A simple and responsive task management application built with React to help users organize daily activities efficiently. It features task creation, deletion, completion tracking, and a clean user-friendly interface for better productivity."
          github="https://github.com/Raj61104/ToDo"
          live="https://raj61104.github.io/ToDo/"
        />

        <ProjectCard
          title="E-Commerce Website"
          image="/E-commerce.png"
          description="A modern and responsive ecommerce frontend application built with React and TypeScript featuring product listings, cart functionality, dynamic product pages, and smooth navigation to provide an engaging online shopping experience."
          github="https://github.com/Raj61104/E-commerce"
          live="https://e-commerce-raj61104.netlify.app/"
        />

        <ProjectCard
          title="Password Generator"
          image="/PassGen.png"
          description="A sleek and responsive password generator application built with React that allows users to create strong, unique passwords based on customizable criteria."
          github="https://github.com/Raj61104/Password-Generator"
          live="https://pass-generator-raj.netlify.app/"
        />

      </div>

    </div>
  );
}