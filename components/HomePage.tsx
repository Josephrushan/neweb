
import React from 'react';
import HeroScrollSequence from './HeroScrollSequence';
import DesignProcess from './DesignProcess';
import RequestQuote from './RequestQuote';
import SEO from './SEO';

const HomePage: React.FC = () => {
  return (
    <>
      <SEO 
        title="Visualmotion | Web Design & Mobile App Development Cape Town"
        description="Visualmotion is a leading digital agency in Cape Town and Kenilworth offering premium web design, mobile app development, and animation services across South Africa."
        keywords="web design Cape Town, mobile app development South Africa, animation studio Kenilworth, digital agency"
      />
      <HeroScrollSequence />
      <DesignProcess />
      <RequestQuote />
    </>
  );
};

export default HomePage;
