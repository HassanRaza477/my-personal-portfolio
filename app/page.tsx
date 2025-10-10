'use client'
import Image from 'next/image';
import { motion } from 'framer-motion';
import { GlobeAltIcon, EnvelopeIcon, CodeBracketSquareIcon } from "@heroicons/react/24/outline";
import Navbar from '@/components/ui/Navbar';
import SocialLinks from '@/components/ui/SocialLinks';
import Project from './projects/page';
import ScrollProgress from '@/components/ui/ScrollProgress';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { useEffect, useState } from 'react';
import ContactForm from './contact/page';
import AboutPage from './about/page';
import EducationPage from './education/page';
import HasanImage from '@/public/images/client1.webp';
import Footer from '@/components/ui/footer';
import ProjectsSection from './projects/page';

export default function Home() {
   const [isLoading, setIsLoading] = useState(true);
  const [isDark, setIsDark] = useState(true); // Dark mode by default

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    // Set dark mode by default
    document.documentElement.classList.add('dark');
    return () => clearTimeout(timer);
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <>
     <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900 transition-all duration-500">
      {/* Enhanced Loading */}
      {isLoading && (
        <div className="fixed inset-0 bg-gray-900 z-50 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-white text-lg font-semibold">Loading Portfolio...</p>
          </div>
        </div>
      )}

      <ScrollProgress />
    
      <main className="container mx-auto px-4 pt-24">
        {/* Modern Hero Section */}
        <section className="flex flex-col md:flex-row items-center justify-between mb-32 mt-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="md:w-1/2 mb-12 md:mb-0"
          >
            <div className="inline-block px-4 py-2 bg-gray-800 rounded-full mb-6">
              <span className="text-purple-400 text-sm font-semibold">👋 Welcome</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white">
              Hi, I&apos;m <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Hasan Raza</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-300">
              <span className="text-purple-400">Frontend Developer</span> • 
              <span className="text-green-400"> Digital Marketer</span> • 
              <span className="text-yellow-400"> Python Developer</span>
            </p>
            <div className="flex gap-4 mb-8">
              <button className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-full font-semibold transition-all transform hover:scale-105">
                View My Work
              </button>
              <button className="px-6 py-3 border-2 border-gray-600 hover:border-purple-500 text-white rounded-full font-semibold transition-all">
                Download CV
              </button>
            </div>
            <SocialLinks />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="md:w-1/2 flex justify-center relative"
          >
            <div className="relative">
              {/* Background Glow */}
              <div className="absolute inset-0 bg-purple-500 rounded-full blur-3xl opacity-20 animate-pulse"></div>
              {/* Profile Image */}
              <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-gray-700 shadow-2xl">
                <Image
                  src={HasanImage}
                  alt="Hasan Raza"
                  fill
                  className="object-cover hover:scale-110 transition-transform duration-500"
                  priority
                />
              </div>
            </div>
          </motion.div>
        </section>

        {/* Enhanced Skills Section */}
        <section className="py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Expertise</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Combining technical skills with creative solutions
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="p-6 bg-gray-800/50 backdrop-blur-lg rounded-2xl border border-gray-700 hover:border-purple-500 transition-all duration-300 group cursor-pointer"
              >
                <div className="p-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl w-12 h-12 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <skill.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  {skill.name}
                </h3>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Modern CTA Section */}
        <section className="py-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-3xl p-8 md:p-12 border border-gray-700 text-center relative overflow-hidden"
          >
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-purple-500 rounded-full"></div>
              <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-pink-500 rounded-full"></div>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white relative z-10">
              Ready to <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Create</span> Together?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto relative z-10">
              Let&apos;s build something amazing that users will love
            </p>
            <button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all transform hover:scale-105 shadow-lg hover:shadow-purple-500/25 flex items-center mx-auto">
              <EnvelopeIcon className="w-6 h-6 mr-2" />
              Start a Project
            </button>
          </motion.div>
        </section>
      </main>
       <AboutPage/>
       <EducationPage/>
      
    </div>
    <ProjectsSection/>
    <ContactForm/>
    <Footer/>
</>
  );
}

const skills = [
  { name: 'Web Development', icon: CodeBracketSquareIcon,  },
  { name: 'Python Developer', icon: CodeBracketSquareIcon },
  { name: 'Digital Marketer', icon: GlobeAltIcon },
  { name: 'UI/UX Design', icon: CodeBracketSquareIcon },
  { name: 'Ms Office', icon: CodeBracketSquareIcon },
];