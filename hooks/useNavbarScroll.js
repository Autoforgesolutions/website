// hooks/useNavbarScroll.js

"use client";

import { useEffect } from "react";

export const useNavbarScroll = () => {
  useEffect(() => {
    const navbar = document.getElementById("navbar");
    const triggerSection = document.getElementById("problem");

    if (!navbar || !triggerSection) return;

    const handleScroll = () => {
      if (window.scrollY > 60) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }

      navbar.classList.toggle(
        "nav-before-trigger",
        triggerSection.getBoundingClientRect().top > 0,
      );
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
};