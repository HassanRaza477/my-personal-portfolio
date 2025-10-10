'use client';
import { motion } from 'framer-motion';
import { AcademicCapIcon, BookOpenIcon, TrophyIcon, BriefcaseIcon, CalendarIcon, MapPinIcon } from '@heroicons/react/24/outline';

export default function EducationPage() {
  return (
    <div id='education' className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900 transition-all duration-500">
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        {/* Enhanced Hero Section */}
        <section className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl mb-6 shadow-2xl">
              <AcademicCapIcon className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
              Educational <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Journey</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              From foundational learning to specialized technical education. my path to becoming a full stack developer
            </p>
          </motion.div>
        </section>

        {/* Modern Timeline Section */}
        <section className="py-12">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Academic <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Timeline</span>
              </h2>
              <p className="text-lg text-gray-400">My educational progression and achievements</p>
            </motion.div>

            <div className="relative">
              {/* Center Line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-purple-500 to-pink-500 rounded-full shadow-lg" />
              
              {educationTimeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className={`flex flex-col lg:flex-row items-center mb-12 ${index % 2 === 0 ? 'lg:flex-row-reverse' : ''}`}
                >
                  {/* Content Card */}
                  <div className="w-full lg:w-5/12 p-4">
                    <motion.div
                      whileHover={{ scale: 1.02, y: -5 }}
                      className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-gray-700 shadow-2xl hover:border-purple-500 transition-all duration-300"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl">
                            <item.icon className="w-5 h-5 text-white" />
                          </div>
                          <span className="text-purple-400 font-semibold">{item.year}</span>
                        </div>
                        <div className="flex items-center gap-1 text-gray-400 text-sm">
                          <CalendarIcon className="w-4 h-4" />
                          <span>{item.duration}</span>
                        </div>
                      </div>
                      
                      <h3 className="text-xl font-bold text-white mb-2">{item.institution}</h3>
                      <p className="text-lg text-purple-400 mb-3 font-semibold">{item.degree}</p>
                      <p className="text-gray-300 mb-4 leading-relaxed">{item.description}</p>
                      
                      <div className="flex items-center gap-2 text-sm text-gray-400">
                        <MapPinIcon className="w-4 h-4" />
                        <span>{item.location}</span>
                      </div>
                    </motion.div>
                  </div>

                  {/* Center Node */}
                  <div className="w-full lg:w-2/12 flex justify-center items-center my-4 lg:my-0">
                    <motion.div
                      whileHover={{ scale: 1.2 }}
                      className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg border-4 border-gray-900"
                    >
                      {index % 2 === 0 ? (
                        <BookOpenIcon className="w-5 h-5 text-white" />
                      ) : (
                        <TrophyIcon className="w-5 h-5 text-white" />
                      )}
                    </motion.div>
                  </div>

                  {/* Spacer */}
                  <div className="hidden lg:block lg:w-5/12" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Enhanced Courses Section */}
        <section className="py-16">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-6xl mx-auto"
          >
            <div className="text-center mb-16">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl mb-4">
                <BriefcaseIcon className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-400">Development</span>
              </h2>
              <p className="text-lg text-gray-400">Specialized courses and certifications to enhance technical skills</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map((course, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="group bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-gray-700 hover:border-green-500 transition-all duration-300 cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-gradient-to-r from-green-500 to-blue-500 rounded-xl group-hover:scale-110 transition-transform">
                      <BookOpenIcon className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-xs font-semibold text-green-400 bg-green-900/30 px-3 py-1 rounded-full">
                      {course.status}
                    </span>
                  </div>
                  
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-green-400 transition-colors">
                    {course.title}
                  </h3>
                  
                  <p className="text-green-400 font-semibold text-sm mb-3">{course.institution}</p>
                  
                  <p className="text-gray-300 text-sm leading-relaxed mb-4">
                    {course.description}
                  </p>
                  
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <span>{course.duration}</span>
                    <span>{course.level}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Stats Section */}
        <section className="py-16">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6 bg-gray-800/30 rounded-2xl border border-gray-700"
              >
                <div className="text-2xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </section>
      </main>
    </div>
  );
}

const educationTimeline = [
  {
    year: "2023-2025",
    duration: "2 Years",
    institution: "Degrree College",
    degree: "Intermediate in Computer Science",
    description: "Currently pursuing advanced studies in Computer Science with focus on programming fundamentals data structures and software development principles.",
    location: "Karachi, Pakistan",
    icon: TrophyIcon
  },
  {
    year: "2021-2023",
    duration: "2 Years",
    institution: "Govt. High School",
    degree: "Matriculation in Science",
    description: "Completed secondary education with distinction in Science stream laying the foundation for technical career with strong analytical and problem solving skills.",
    location: "Karachi, Pakistan",
    icon: AcademicCapIcon
  },
  {
    year: "2021-2025",
    duration: "5 Years",
    institution: "jamia tul madian",
    degree: "FA in Islamiyat",
    location: "Karachi, Pakistan",
    icon: AcademicCapIcon
  },
];

const courses = [
  {
    title: "Python Programming",
    institution: "Governor House",
    description: "Comprehensive Python programming covering fundamentals data structures OOP and real world applications.",
    duration: "6 Months",
    level: "Advanced",
    status: "Completed"
  },
  {
    title: "Digital Marketing",
    institution: "Bano Qabil",
    description: "Specialized training in SEO strategies social media marketing analytics and data driven campaign optimization.",
    duration: "4 Months",
    level: "Professional",
    status: "Completed"
  },
  {
    title: "Frontend Development",
    institution: "Governor House",
    description: "Modern frontend development bootcamp covering React Next.js TypeScript and advanced UI/UX principles.",
    duration: "8 Months",
    level: "Advanced",
    status: "Completed"
  },
  {
    title: "Artificial Intelligence",
    institution: "Governor House",
    description: "Current specialization in AI concepts machine learning fundamentals and practical AI applications development.",
    duration: "Ongoing",
    level: "Intermediate",
    status: "In Progress"
  },
  {
    title: "Computer IT Fundamentals",
    institution: "ICS",
    description: "Comprehensive computer fundamentals including hardware software MS Office suite and basic programming concepts.",
    duration: "1 Year",
    level: "Pro",
    status: "Completed"
  },
  {
    title: "Web Development",
    institution: "Self-Paced",
    description: "Continuous learning in modern web technologies frameworks and best practices through online resources and projects.",
    duration: "Continuous",
    level: "Expert",
    status: "Completed"
  }
];

const stats = [
  { value: "6", label: "Courses Completed" },
  { value: "3+", label: "Years Learning" },
  { value: "2", label: "Degrees Pursued" },
  { value: "100%", label: "Commitment" }
];