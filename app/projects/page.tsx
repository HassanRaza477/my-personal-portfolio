'use client'
import { ArrowTopRightOnSquareIcon, EyeIcon, CodeBracketIcon } from '@heroicons/react/24/solid';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { useState } from 'react';

interface Project {
  title: string;
  description: string;
  image: string;
  link: string;
  tech: string[];
  category: string;
  featured?: boolean;
}

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('all');

  const categories = ['all', 'fullstack', 'frontend', 'python', 'webapp'];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <div id='project' className="bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900 transition-all duration-500 overflow-hidden">
      <main className="mx-auto px-4 sm:px-6 pt-28">
        {/* Enhanced Projects Header */}
        <section className="py-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl mb-6 shadow-2xl">
              <CodeBracketIcon className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Projects</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-12">
              A collection of my recent work showcasing full stack development  modern web applications and innovative solutions
            </p>
          </motion.div>

          {/* Filter Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap justify-center gap-4 mb-16"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 capitalize ${
                  activeFilter === category
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/25'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-700'
                }`}
              >
                {category === 'all' ? 'All Projects' : category}
              </button>
            ))}
          </motion.div>
        </section>

        {/* Enhanced Projects Grid */}
        <section className="py-8" id="projects">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative bg-gray-800/50 backdrop-blur-lg rounded-2xl overflow-hidden border border-gray-700 hover:border-purple-500 transition-all duration-500 cursor-pointer"
              >
                {/* Project Image */}
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent opacity-60 group-hover:opacity-20 transition-opacity duration-500" />
                  
                  {/* Featured Badge */}
                  {project.featured && (
                    <div className="absolute top-4 left-4 bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                      Featured
                    </div>
                  )}
                  
                  {/* Hover Actions */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40">
                    <div className="flex gap-4">
                      <a 
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-all duration-300 transform hover:scale-110"
                      >
                        <EyeIcon className="w-6 h-6 text-white" />
                      </a>
                      <button className="p-3 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-all duration-300 transform hover:scale-110">
                        <CodeBracketIcon className="w-6 h-6 text-white" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors duration-300">
                      {project.title}
                    </h3>
                    <ArrowTopRightOnSquareIcon className="w-5 h-5 text-gray-400 group-hover:text-purple-400 transition-colors duration-300 flex-shrink-0 mt-1" />
                  </div>
                  
                  <p className="text-gray-300 mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  
                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span 
                        key={tech}
                        className="px-3 py-1 text-xs rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-300 border border-purple-500/30 backdrop-blur-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Empty State */}
          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <div className="text-gray-400 text-lg mb-4">
                No projects found in this category
              </div>
              <button
                onClick={() => setActiveFilter('all')}
                className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-full font-semibold hover:scale-105 transition-transform duration-300"
              >
                View All Projects
              </button>
            </motion.div>
          )}
        </section>

        {/* Call to Action */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="py-20 text-center"
        >
          <div className="bg-gray-800/50 backdrop-blur-lg rounded-3xl p-12 border border-gray-700 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Interested in Working Together?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Lets discuss how we can bring your next project to life with modern technology and innovative solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#contact"
                className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-full font-semibold hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-purple-500/25"
              >
                Start a Project
              </a>
              <a
                href="#about"
                className="border-2 border-gray-600 text-white px-8 py-4 rounded-full font-semibold hover:border-purple-500 hover:scale-105 transition-all duration-300"
              >
                View My Skills
              </a>
            </div>
          </div>
        </motion.section>
      </main>
    </div>
  );
}

const projects: Project[] = [
  {
    title: "Physical AI & Humanoid Robotics book",
    description: "This project is currently in the development stage, and I still need to add a RAG chatbot, a login/signup system using Better Auth, and a language converter to this book.",
    image: "/images/book.jpg",
    link: "https://hassanraza477.github.io/Phisical-ai-book/docs/intro",
    tech: ["Docusaurus", "Speckit","TypeScript", "gemini-cli", "claude-cli", "MongoDB", "Tailwind CSS", "React"],
    category: "fullstack",
    featured: true
  },
  {
    title: "Traveling & Booking Website",
    description: "Full stack travel booking platform with modern UI secure payments and admin dashboard. Features destination management user authentication and booking processing.",
    image: "/images/travel.jpg",
    link: "https://github.com/HassanRaza477/voyage.git",
    tech: ["Next.js", "TypeScript", "Node.js", "Sanity", "Tailwind CSS"],
    category: "fullstack",
    featured: true
  },
  {
    title: "organic product website",
    description: "This Website is live on search engine.Full stack ecommerce solution with modern UI secure payments and admin dashboard. Features product management user authentication and order processing.",
    image: "/images/ytal.jpg",
    link: "https://www.ytal.pk/",
    tech: ["Next.js", "TypeScript", "Node.js", "Sanity", "Tailwind CSS"],
    category: "fullstack",
    featured: true
  },
  {
    title: "E-Commerce Platform",
    description: "Full-stack e-commerce solution with modern UI secure payments and admin dashboard. Features product management user authentication and order processing.",
    image: "/images/ecommerce.png",
    link: "https://hackthon-e-commerce-5k3v.vercel.app/",
    tech: ["Next.js", "TypeScript", "Node.js", "Sanity", "Tailwind CSS",],
    category: "fullstack",
    featured: true
  },
  {
    title: "Vehicle Reporting System",
    description: "Comprehensive vehicle reporting platform with real-time updates analytics dashboard and automated reporting features for fleet management.",
    image: "/images/vin.png",
    link: "https://vehical-report-w1le.vercel.app/",
    tech: ["Next.js", "TypeScript", "Sanity", "API Integration", "React.js", "Node.js"],
    category: "fullstack",
    featured: true
  },
  {
    title: "Modern Blog Platform",
    description: "Content-rich blog website with CMS integration SEO optimization and engaging user interface for seamless content consumption.",
    image: "/images/blog.png",
    link: "https://new-milestone-3-2kpt.vercel.app/",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Sanity CMS", "SEO"],
    category: "frontend"
  },
  {
    title: "Restaurant Website",
    description: "Modern restaurant platform featuring online menu reservation system and food ordering with real-time availability updates.",
    image: "/images/food.png",
    link: "https://gn-foods-6a62.vercel.app/",
    tech: ["Next.js", "TypeScript", "Node.js", "Tailwind CSS", "API"],
    category: "webapp"
  },
  {
    title: "Healthcare Clinic Portal",
    description: "Professional healthcare website with appointment booking patient portal and service information for modern medical practices.",
    image: "/images/clinic.png",
    link: "https://health-care-website-7h41.vercel.app/",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Form Handling"],
    category: "webapp"
  },
  {
    title: "Password Strength Analyzer",
    description: "Interactive password strength meter with real-time security feedback and recommendations for creating secure passwords.",
    image: "/images/meter.png",
    link: "https://unit-converter-wsiqyyuxr6xzeovxsen5tl.streamlit.app/",
    tech: ["Python", "Streamlit", "Security", "Algorithms"],
    category: "python"
  },
  {
    title: "Universal Unit Converter",
    description: "Comprehensive unit conversion tool supporting multiple measurement systems with intuitive interface and real-time calculations.",
    image: "/images/unit.png",
    link: "https://unit-converter-mwohppuwe8xvd4vm5jc8ej.streamlit.app/",
    tech: ["Python", "Streamlit", "Mathematics", "UI/UX"],
    category: "python"
  },
  {
    title: "Professional Resume Builder",
    description: "Dynamic resume creation platform with templates real-time preview and downloadable professional resume formats.",
    image: "/images/resume.png",
    link: "https://new-milestone.vercel.app/",
    tech: ["TypeScript", "React", "PDF Generation", "UI/UX"],
    category: "frontend"
  },
];