// app/homepage/page.js
"use client";
import React from 'react';
import Hero from "./hero/page";
import Track from "./track/page";
import About from "./About/page";
import Rules from "../rules/page";
import Footer from './footer';

export default function Homepage() {
  return (
    <>
      <div id="hero" className="">
        <Hero />
      </div>
      
      <div id="about">
        <About />
      </div>
      
      <div id="track">
        <Track />
      </div>
      
      <div id="rules">
        <Rules />
      </div>

      <Footer/>
    </>
  );
}