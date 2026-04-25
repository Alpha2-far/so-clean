import React from 'react';
import PageHeader from '../components/PageHeader';
import ServicesGrid from '../sections/ServicesGrid';
import BookingBar from '../sections/BookingBar';
import PricingSection from '../sections/PricingSection';
import PackagesSection from '../sections/PackagesSection';
import ConditionsSection from '../sections/ConditionsSection';

export default function Services() {
  React.useEffect(() => {
    document.title = "Nos Services — So Clean";
  }, []);

  return (
    <>
      <PageHeader title="Nos Services" breadcrumb="Services" />
      <div className="pt-8 bg-bg-secondary">
        <BookingBar />
      </div>
      <ServicesGrid />
      <PricingSection />
      <PackagesSection />
      <ConditionsSection />
    </>
  );
}
