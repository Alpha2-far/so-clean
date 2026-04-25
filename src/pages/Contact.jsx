import React from 'react';
import PageHeader from '../components/PageHeader';
import ContactSection from '../sections/ContactSection';

export default function Contact() {
  React.useEffect(() => {
    document.title = "Contactez-nous — So Clean";
  }, []);

  return (
    <>
      <PageHeader title="Contactez-nous" breadcrumb="Contact" />
      <ContactSection />
    </>
  );
}
