import type { Metadata } from 'next';
import { TimelessClassroomLanding } from '@/landing-page/src/components/TimelessClassroomLanding';

export const metadata: Metadata = {
  title: 'Eureka — Turn Curiosity into Understanding',
  description:
    'Step into an interactive university classroom built around your notes and questions. Learn with an AI teacher, classmates, synchronized whiteboard, and hands-on simulations.',
};

export default function LandingPreviewPage() {
  return <TimelessClassroomLanding />;
}
