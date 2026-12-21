import ServicePage from './ServicePage';
import { christmasPage } from '../data/site';

export default function ChristmasLighting() {
  return <ServicePage path="/christmas-lighting" page={christmasPage} interestDefault="Custom Christmas Lighting" />;
}
