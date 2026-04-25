import React from 'react';
import PageHeader from '../components/PageHeader';
import KnowAboutUs from '../sections/KnowAboutUs';
import Features from '../sections/Features';

export default function About() {
  React.useEffect(() => {
    document.title = "À propos de nous — So Clean";
  }, []);

  return (
    <>
      <PageHeader title="À propos de nous" />
      <KnowAboutUs />
      <Features />
    </>
  );
}
