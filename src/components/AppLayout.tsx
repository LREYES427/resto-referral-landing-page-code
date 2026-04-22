import React from 'react';
import Header from './Header';
import Hero from './Hero';
import WhyRefer from './WhyRefer';
import Partners from './Partners';
import ReferralForm from './ReferralForm';
import Contact from './Contact';
import Footer from './Footer';

const AppLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <WhyRefer />
        <Partners />
        <ReferralForm />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default AppLayout;
