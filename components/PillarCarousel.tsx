"use client";

import { useEffect, useId, useState } from "react";
import Link from "next/link";
import type { Program } from "@/lib/site";
import Photo from "./Photo";

export default function PillarCarousel({ programs, variant = "section" }: { programs: Program[]; variant?: "section" | "hero" }) {
  const [current, setCurrent] = useState(0);
  const [manualPaused, setManualPaused] = useState(false);
  const [interactionPaused, setInteractionPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState<boolean | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const slideId = useId();

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReduceMotion(query.matches);

    updatePreference();
    query.addEventListener("change", updatePreference);
    return () => query.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (manualPaused || interactionPaused || reduceMotion !== false) return;

    const timer = window.setInterval(() => {
      setCurrent((index) => (index + 1) % programs.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [interactionPaused, manualPaused, programs.length, reduceMotion]);

  const showSlide = (index: number) => {
    setCurrent(index);
    setAnnouncement(`${programs[index].title}, pillar ${index + 1} of ${programs.length}`);
  };

  const showPrevious = () => {
    showSlide((current - 1 + programs.length) % programs.length);
  };

  const showNext = () => {
    showSlide((current + 1) % programs.length);
  };

  const pillar = programs[current];

  return (
    <div
      className={variant === "hero" ? "home-hero-carousel" : "home-pillar-carousel"}
      role="region"
      aria-roledescription="carousel"
      aria-label="Our six pillars"
      onMouseEnter={() => setInteractionPaused(true)}
      onMouseLeave={() => setInteractionPaused(false)}
      onFocusCapture={() => setInteractionPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) {
          setInteractionPaused(false);
        }
      }}
    >
      <article
        id={slideId}
        className={variant === "hero" ? "home-hero-slide" : "home-pillar-slide"}
        role="group"
        aria-roledescription="slide"
        aria-label={`${current + 1} of ${programs.length}: ${pillar.title}`}
        key={pillar.slug}
      >
        {pillar.image ? (
          <Photo
            className={variant === "hero" ? "home-hero-photo" : "home-pillar-photo"}
            src={pillar.image}
            alt={pillar.alt ?? pillar.title}
            w={900}
            h={620}
          />
        ) : (
          <div
            className={`${variant === "hero" ? "home-hero-photo" : "home-pillar-photo"} home-pillar-photo-placeholder`}
            role="img"
            aria-label={`${pillar.title} photo coming soon`}
          />
        )}
        {variant === "hero" ? (
          <div className="home-hero-caption">
            <span>Pillar {current + 1} of {programs.length} · {pillar.tag}</span>
            <strong>{pillar.title}</strong>
            <p>{pillar.short}</p>
            <Link href={`/programs/${pillar.slug}`}>Explore this pillar &rarr;</Link>
          </div>
        ) : (
          <div className="home-pillar-copy">
            <p className="eyebrow">Pillar {current + 1} of {programs.length}</p>
            <h3>{pillar.title}</h3>
            <p>{pillar.short}</p>
            <ul>
              {pillar.activities.slice(0, 3).map((activity) => <li key={activity}>{activity}</li>)}
            </ul>
            <Link href={`/programs/${pillar.slug}`} className="more">Learn more about {pillar.title} &rarr;</Link>
          </div>
        )}
      </article>

      <div className={variant === "hero" ? "home-hero-carousel-navigation" : "home-pillar-navigation"}>
        <div className={variant === "hero" ? "home-hero-carousel-arrows" : "home-pillar-arrows"}>
          <button type="button" onClick={showPrevious} aria-label="Previous pillar" aria-controls={slideId}>&larr;</button>
          <button type="button" onClick={showNext} aria-label="Next pillar" aria-controls={slideId}>&rarr;</button>
        </div>
        <div className={variant === "hero" ? "home-hero-carousel-dots" : "home-pillar-dots"} aria-label="Choose a pillar">
          {programs.map((program, index) => (
            <button
              type="button"
              key={program.slug}
              onClick={() => showSlide(index)}
              aria-label={`Show ${program.title} pillar`}
              aria-controls={slideId}
              aria-current={index === current ? "true" : undefined}
            />
          ))}
        </div>
        <button
          type="button"
          className={variant === "hero" ? "home-hero-carousel-pause" : "home-pillar-pause"}
          onClick={() => setManualPaused((paused) => !paused)}
          disabled={reduceMotion !== false}
          aria-label={manualPaused ? "Resume automatic pillar slides" : "Pause automatic pillar slides"}
        >
          {reduceMotion !== false ? "Auto-play off" : manualPaused ? "Play" : "Pause"}
        </button>
      </div>

      <p className="sr-only" aria-live="polite">{announcement}</p>
    </div>
  );
}
