'use client';
import { motion } from 'framer-motion';
import { CodeBracketIcon, HeartIcon, SparklesIcon, AcademicCapIcon, BriefcaseIcon } from '@heroicons/react/24/outline';
import SocialLinks from '@/components/ui/SocialLinks';
import Image from 'next/image';
import HasanImage from '@/public/images/client1.webp';

export default function AboutPage() {
  return (
    <div id='about' className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900 transition-all duration-500">
      <main className="container mx-auto px-4 pt-24">
        {/* Enhanced Hero Section */}
        <section className="flex flex-col-reverse lg:flex-row items-center justify-between gap-16 mb-28">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-gray-800 rounded-full mb-6"
            >
              <SparklesIcon className="w-4 h-4 text-purple-400" />
              <span className="text-sm font-semibold text-purple-400">Full Stack Developer</span>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 text-white leading-tight">
              About <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Hasan Raza</span>
            </h1>
            
            <p className="text-lg md:text-xl mb-8 text-gray-300 leading-relaxed">
              Passionate and results driven <span className="text-purple-400">Frontend Developer</span> <span className="text-green-400">Digital Marketer</span> and <span className="text-yellow-400">Python Developer</span> with a strong foundation in web technologies and data driven marketing strategies.
            </p>

            <p className="text-lg mb-8 text-gray-400 leading-relaxed">
              I specialize in building modern responsive and user friendly web applications using cutting edge technologies like <span className="text-cyan-400">Next.js</span>  <span className="text-blue-400">React</span> <span className="text-teal-400">Tailwind CSS</span> and <span className="text-blue-300">TypeScript</span>.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-6 mb-8">
              <div className="flex items-center gap-4 text-gray-300">
                <BriefcaseIcon className="w-5 h-5 text-green-400" />
                <span>2+ Years Experience</span>
              </div>

            </div>

            <div className="flex justify-center lg:justify-start items-center gap-4">
              <SocialLinks />
            </div>
          </motion.div>

          {/* Enhanced Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 flex justify-center relative"
          >
            <div className="relative">
              {/* Background Glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl blur-3xl opacity-20 animate-pulse"></div>
              
              {/* Main Image Container */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-2xl overflow-hidden border-4 border-gray-700 shadow-2xl"
              >
                <Image
                  src={HasanImage}
                  alt="Hasan Raza"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                  priority
                />
              </motion.div>

              {/* Floating Elements */}
              <motion.div
                animate={{ 
                  y: [0, -20, 0],
                  rotate: [0, 5, 0]
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute -top-4 -right-4 bg-gradient-to-r from-purple-500 to-pink-500 p-4 rounded-xl shadow-2xl"
              >
                <CodeBracketIcon className="w-6 h-6 text-white" />
              </motion.div>

              <motion.div
                animate={{ 
                  y: [0, -15, 0],
                  rotate: [0, -5, 0]
                }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1
                }}
                className="absolute -bottom-4 -left-4 bg-gradient-to-r from-green-500 to-blue-500 p-4 rounded-xl shadow-2xl"
              >
                <HeartIcon className="w-6 h-6 text-white" />
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* Enhanced Skills Section */}
        <section className="py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Arsenal</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Mastery of modern technologies and frameworks to build exceptional digital experiences
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {technologies.map((tech, index) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="group p-6 bg-gray-800/50 backdrop-blur-lg rounded-2xl border border-gray-700 hover:border-purple-500 transition-all duration-300 cursor-pointer"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl group-hover:scale-110 transition-transform duration-300">
                    <tech.icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-lg font-bold text-purple-400">
                    {tech.proficiency}%
                  </span>
                </div>
                
                <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-purple-400 transition-colors">
                  {tech.name}
                </h3>
                
                <div className="w-full bg-gray-700 rounded-full h-3">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${tech.proficiency}%` }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                    className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full shadow-lg shadow-purple-500/25"
                  />
                </div>
                
                <p className="text-gray-400 text-sm mt-3">
                  {tech.experience}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Enhanced Passions Section */}
        <section className="py-20">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-gray-800/50 backdrop-blur-lg p-8 rounded-3xl border border-gray-700 shadow-2xl text-center relative overflow-hidden"
            >
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-5">
                <div className="absolute -top-20 -right-20 w-40 h-40 bg-purple-500 rounded-full"></div>
                <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-pink-500 rounded-full"></div>
              </div>
              
              <div className="relative z-10">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl mb-6">
                  <HeartIcon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-white mb-4">Beyond Code</h3>
                <p className="text-xl text-gray-300 mb-6 leading-relaxed">
                  Passionate about sharing knowledge and contributing to the developer community
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                  <div className="p-4 bg-gray-700/50 rounded-xl">
                    <h4 className="font-semibold text-purple-400 mb-2">Open Source</h4>
                    <p className="text-gray-400 text-sm">Active contributor to various open source projects</p>
                  </div>
                  <div className="p-4 bg-gray-700/50 rounded-xl">
                    <h4 className="font-semibold text-green-400 mb-2">Tech Blogging</h4>
                    <p className="text-gray-400 text-sm">Sharing insights and tutorials with the community</p>
                  </div>
                  <div className="p-4 bg-gray-700/50 rounded-xl">
                    <h4 className="font-semibold text-blue-400 mb-2">Mentorship</h4>
                    <p className="text-gray-400 text-sm">Guiding aspiring developers at coding bootcamps</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  );
}

const technologies = [
  { 
    name: 'Agentic AI ', 
    icon: CodeBracketIcon, 
    proficiency: 50, 
    experience: '4 month building scalable Agents' 
  },
  { 
    name: 'React/Next.js', 
    icon: CodeBracketIcon, 
    proficiency: 90, 
    experience: '3+ years building scalable applications' 
  },
  { 
    name: 'TypeScript', 
    icon: CodeBracketIcon, 
    proficiency: 85, 
    experience: 'Type safe development expert' 
  },
  { 
    name: 'Tailwind CSS', 
    icon: CodeBracketIcon, 
    proficiency: 95, 
    experience: 'Utility first CSS mastery' 
  },
  { 
    name: 'Python', 
    icon: CodeBracketIcon, 
    proficiency: 80, 
    experience: 'Backend development and automation' 
  },
  { 
    name: 'JavaScript', 
    icon: CodeBracketIcon, 
    proficiency: 85, 
    experience: 'Modern ES6+ features' 
  },
  { 
    name: 'HTML/CSS', 
    icon: CodeBracketIcon, 
    proficiency: 95, 
    experience: 'Semantic markup and modern CSS' 
  },
  { 
    name: 'Git/GitHub', 
    icon: CodeBracketIcon, 
    proficiency: 90, 
    experience: 'Version control and collaboration' 
  },
  { 
    name: 'REST APIs', 
    icon: CodeBracketIcon, 
    proficiency: 80, 
    experience: 'API integration and development' 
  },
];