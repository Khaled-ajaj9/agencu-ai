import React, { useEffect, useRef, useState } from "react";
import Navbar from "./compoents/Navbar";
import Hero from "./compoents/Hero";
import Trusied from "./compoents/Trusied";
import Services from "./compoents/Services";
import OutWork from "./compoents/OutWork";
import Teams from "./compoents/Teams";
import Contect from "./compoents/Contect";
import { Toaster } from "react-hot-toast";
import Footer from "./compoents/Footer";

const App = () => {
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") ? localStorage.getItem("theme") : "light"
  );
  const dotRef = useRef(null);
  const outlineRef = useRef(null);

  // refs
  const mouse = useRef({ x: 0, y: 0 });
  const position = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };

    document.addEventListener("mousemove", handleMouseMove);

    const animate = () => {
      position.current.x += (mouse.current.x - position.current.x) * 0.1;
      position.current.y += (mouse.current.y - position.current.y) * 0.1;

      if (dotRef.current && outlineRef.current) {
        dotRef.current.style.transform = `translate3d(${
          mouse.current.x - 6
        }px, ${mouse.current.y - 6}px, 0)`;

        outlineRef.current.style.transform = `translate3d(${
          position.current.x - 20
        }px, ${position.current.y - 20}px, 0)`;
      }

      requestAnimationFrame(animate);
    };
    animate();

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div className="dark:bg-black relative">
      <Toaster />
      <Navbar theme={theme} setTheme={setTheme} />
      <Hero />
      <Trusied />
      <Services />
      <OutWork />
      <Teams />
      <Contect />
      <Footer theme={theme} />

      {/* custum cursor ring*/}
      <div
        ref={outlineRef}
        className="fixed top-0 left-0 h-10 w-10 rounded-full 
      border border-primary pointer-events-none z-[9999]"
        style={{ transition: "transform 0.1s ease-out" }}
      ></div>

      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-3 w-3 rounded-full 
      bg-primary pointer-events-none z-[9999]"
      ></div>
    </div>
  );
};

export default App;
