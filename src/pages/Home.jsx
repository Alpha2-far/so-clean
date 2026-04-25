import React from 'react';
import Hero from '../sections/Hero';
import BookingBar from '../sections/BookingBar';
import Features from '../sections/Features';
import KnowAboutUs from '../sections/KnowAboutUs';
import ServicesGrid from '../sections/ServicesGrid';
import VideoSection from '../sections/VideoSection';
import FaqSection from '../sections/FaqSection';

export default function Home() {
  // Update document title for SEO
  React.useEffect(() => {
    document.title = "So Clean — Votre bien-être, notre priorité.";
  }, []);

  return (
    <>
      <Hero />
      <BookingBar />
      <Features />
      <KnowAboutUs />
      <ServicesGrid showHeading={true} />
      <VideoSection />
      <FaqSection />
    </>
  );
}
