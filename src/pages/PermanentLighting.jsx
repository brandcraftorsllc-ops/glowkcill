import ServicePage from './ServicePage';
import { permanentPage } from '../data/site';

export default function PermanentLighting() {
  return <ServicePage path="/permanent-lighting" page={permanentPage} interestDefault="Permanent Exterior Lighting" />;
}
