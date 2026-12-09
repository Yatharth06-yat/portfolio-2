import React, { useState, useEffect } from 'react';

export default function FloatingCTA() {
  const [label, setLabel] = useState('EXPLORE PROJECTS');
  const [targetId, setTargetId] = useState('#projects');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight / 2;

      const aboutEl = document.querySelector('#about');
      const skillsEl = document.querySelector('#skills');
      const projEl = document.querySelector('#projects');
      const expEl = document.querySelector('#experience');
      const algoEl = document.querySelector('#algorithms');
      const contactEl = document.querySelector('#contact');

      if (contactEl && scrollPos >= contactEl.offsetTop) {
        setLabel('LET\'S TALK');
        setTargetId('#contact');
      } else if (algoEl && scrollPos >= algoEl.offsetTop) {
        setLabel('LET\'S CONNECT');
        setTargetId('#contact');
      } else if (expEl && scrollPos >= expEl.offsetTop) {
        setLabel('ALGORITHMS & DSA');
        setTargetId('#algorithms');
      } else if (projEl && scrollPos >= projEl.offsetTop) {
        setLabel('MILESTONES');
        setTargetId('#experience');
      } else if (skillsEl && scrollPos >= skillsEl.offsetTop) {
        setLabel('FEATURED PROJECTS');
        setTargetId('#projects');
      } else if (aboutEl && scrollPos >= aboutEl.offsetTop) {
        setLabel('SKILLS LANDSCAPE');
        setTargetId('#skills');
      } else {
        setLabel('EXPLORE PROJECTS');
        setTargetId('#projects');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = () => {
    const el = document.querySelector(targetId);
    if (el) {
      const offset = 70;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <button
      onClick={handleClick}
      className="sticky-flow-pill"
      aria-label="Contextual Quick Scroll"
    >
      <span className="accent-dot" />
      <span>↓ {label}</span>
    </button>
  );
}
