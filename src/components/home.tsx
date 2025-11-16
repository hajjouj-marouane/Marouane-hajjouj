import { LanguageProvider } from '@/contexts/LanguageContext';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Experience from '@/components/Experience';
import Skills from '@/components/Skills';
import Contact from '@/components/Contact';
import Chatbot from '@/components/Chatbot';

export default function Home() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-[#222629]">
        <Navbar />
        <Hero />
        <Experience />
        <Skills />
        <Contact />
        <Chatbot />
      </div>
    </LanguageProvider>
  );
}