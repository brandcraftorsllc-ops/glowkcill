import Seo from '../components/Seo';
import Hero from '../sections/home/Hero';
import Marquee from '../sections/home/Marquee';
import Services from '../sections/home/Services';
import Permanent from '../sections/home/Permanent';
import Gallery from '../sections/home/Gallery';
import HomeVideos from '../sections/home/HomeVideos';
import Reviews from '../sections/home/Reviews';
import { HomeProcess, ServiceArea } from '../sections/home/ProcessArea';
import ShortQuote from '../sections/home/ShortQuote';

export default function Home() {
  return (
    <>
      <Seo path="/" />
      <Hero />
      <Marquee />
      <Services />
      <Permanent />
      <Gallery />
      <HomeVideos />
      <Reviews />
      <HomeProcess />
      <ServiceArea />
      <ShortQuote />
    </>
  );
}
