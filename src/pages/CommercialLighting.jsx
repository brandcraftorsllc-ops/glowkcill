import ServicePage from './ServicePage';
import { commercialPage } from '../data/site';

export default function CommercialLighting() {
  return <ServicePage path="/commercial-lighting" page={commercialPage} interestDefault="Commercial Lighting" />;
}
