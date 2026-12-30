"use client";

import { MotionConfig } from "motion/react";
import Hero from "./components/Hero";
import Container from "@/about/page";
import ContactLinks from "./components/ContactLinks";

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <Hero />
      <Container/>
      <ContactLinks />
    </MotionConfig>
  );
}
