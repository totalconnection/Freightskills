import { GrowthHome } from '@/components/growth-home';
import { metadata as meta } from '@/lib/config';
export const metadata = meta(
  'Freight training, AI implementation & ongoing support',
  'Build a stronger freight business with practical courses, done-for-you AI setup, and done-with-you support from Freightskills and Luis Uribe.',
  '/',
);
export default function Home() {
  return <GrowthHome />;
}
