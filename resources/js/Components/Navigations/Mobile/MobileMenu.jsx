
import * as React from "react";
import { useRef } from "react";
import { motion, useCycle } from "framer-motion";
import { useDimensions } from "./use-dimensions";
import { MenuToggle } from "./MenuToggle";
import { Navigation } from "./Navigation";
import "./style.css";
import sun from "../../../../images/Illustrations/full-sun.png";
import bottomHorizon from "../../../../images/Illustrations/horizon.png";
import nube from "../../../../images/Illustrations/nube.png";
import child from "../../../../images/Illustrations/child.png";


export const MobileMenu = () => {
  const [windowSize, setWindowSize] = React.useState([
    window.innerWidth,
    window.innerHeight,
  ]);

  React.useEffect(() => {
    const handleWindowResize = () => {
      setWindowSize([window.innerWidth, window.innerHeight]);
    };

    window.addEventListener('resize', handleWindowResize);

    return () => {
      window.removeEventListener('resize', handleWindowResize);
    };
  });

  const sidebar = {
    open: (window = windowSize) => ({
      clipPath: `circle(${window[1] * 2 + 100 }px at ${window[0] - 40}px 37px)`,
      transition: {
        stiffness: 400,
        restDelta: 2
      }
    }),
    closed: (width = windowSize[0]) => ({
      clipPath: `circle(30px at ${width - 40}px 37px)`,
      transition: {
        delay: 0.5,
        stiffness: 400,
        damping: 40
      }
    })
  };

  const sidebarMenu = {
    closed: {
      display: "none",
      transition: {
        delay: 1.5,
      }
    },
    open: {
      display: "flex",
    }
  };


  const [isOpen, toggleOpen] = useCycle(false, true);
  const containerRef = useRef(null);
  const { height } = useDimensions(containerRef);

  return (
    <motion.nav
      className={"mobileMenu"}
      initial={false}
      animate={isOpen ? "open" : "closed"}
      custom={height}
      ref={containerRef}
    >
      <motion.div className="background" variants={sidebar}>
        <motion.div className="mobileMenuContent" variants={sidebarMenu}>
          <Navigation />

          <img className="absolute -z-10 max-w-[250px] -top-24 -left-20" src={sun} alt="" />
          <img className="absolute bottom-0 w-screen left-0 object-cover -z-10 " src={bottomHorizon} alt="" />
          <img className="absolute top-48 right-0 max-w-[150px] object-cover -z-10 " src={nube} alt="" />
          <img className="absolute bottom-20 sm:bottom-36 -right-10 sm:-right-3 max-w-[200px] object-cover -z-10 " src={child} alt="" />
        </motion.div>
        <MenuToggle toggle={() => toggleOpen()} />
      </motion.div>
    </motion.nav>
  );
};
