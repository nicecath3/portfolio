import { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: {
    canonical: 'https://kgrportfolio.vercel.app/web',
  },
};

import { NavBar } from '@/app/web/layout/navbar';
import { Footer } from '@/app/web/layout/footer';
import { Projects } from '@/app/web/components/project';
import { AboutMe } from '@/app/web/components/aboutMe';
import { Skills } from '@/app/web/components/skills';
import { Contact } from '@/app/web/components/contact';
import { Experience } from '@/app/web/components/experience';

export default function Home() {
  return (
    <>
      <NavBar />
      <main>
        <AboutMe />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
