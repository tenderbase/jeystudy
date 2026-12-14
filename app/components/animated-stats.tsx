"use client";

import { useEffect, useState } from "react";

const stats = [
  { value: 45, suffix: "", label: "LANGUAGE TUTORS", duration: 1500 },
  { value: 11, suffix: "", label: "SA OFFICIAL LANGUAGES", duration: 1250 },
  { value: 24, suffix: "/7", label: "LEARN ON YOUR SCHEDULE", duration: 1400 },
];

export default function AnimatedStats() {
  const [started, setStarted] = useState(false);
  const [values, setValues] = useState(stats.map(() => 0));

  useEffect(() => {
    const section = document.querySelector(".intro-strip");
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      setValues(stats.map((stat) => stat.value));
      return;
    }

    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const elapsed = now - start;
      setValues(stats.map((stat) => {
        const progress = Math.min(elapsed / stat.duration, 1);
        const eased = 1 - Math.pow(1 - progress, 4);
        return Math.round(stat.value * eased);
      }));
      if (stats.some((stat) => elapsed < stat.duration)) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [started]);

  return (
    <div className="intro-stats" aria-label="JeyStudy learning at a glance">
      {stats.map((stat, index) => (
        <div className="intro-stat" key={stat.label}>
          <span className="intro-stat-value" aria-label={`${stat.value}${stat.suffix}`}>
            {values[index]}{stat.suffix}
          </span>
          <small>{stat.label}</small>
        </div>
      ))}
    </div>
  );
}
