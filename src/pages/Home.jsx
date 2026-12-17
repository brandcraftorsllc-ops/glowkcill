import { useState } from 'react';
import Seo from '../components/Seo';
import Hero from '../sections/home/Hero';
import Marquee from '../sections/home/Marquee';
import Services from '../sections/home/Services';
import Permanent from '../sections/home/Permanent';
import Gallery from '../sections/home/Gallery';
import Reviews from '../sections/home/Reviews';
import { Process, ServiceArea, Faq } from '../sections/home/ProcessAreaFaq';
import Contact from '../sections/home/Contact';
import { homeFaq } from '../data/site';

export default function Home() {
  const [interest, setInterest] = useState('');
  return (
    <>
      <Seo path="/" faq={homeFaq} />
      <Hero />
      <Marquee />
      <Services />
      <Permanent />
      <Gallery />
      <Reviews />
      <Process />
      <ServiceArea />
      <Faq />
      <Contact interest={interest} setInterest={setInterest} />
    </>
  );
}
