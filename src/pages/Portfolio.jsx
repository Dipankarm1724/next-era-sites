import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ExternalLink, Code } from 'lucide-react'

export default function Portfolio() {
  return (
    <div className="pt-20">
      <HeroSection />
      <ProjectsGrid />
    </div>
  )
}

function HeroSection() {
  return (
    <section className="gradient-bg py-32">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Our <span className="text-gradient">Portfolio</span>
          </h1>
          <p className="text-xl text-gray-300">
            Explore our collection of successful projects and see the quality we deliver
          </p>
        </motion.div>
      </div>
    </section>
  )
}

function ProjectsGrid() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [filter, setFilter] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)

  const categories = ['All', 'E-Commerce', 'Corporate', 'Tech', 'Hospitality', 'Healthcare']

  const projects = [
    {
      id: 1,
      title: 'Luxe Fashion Store',
      category: 'E-Commerce',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop',
      description: 'A high-end fashion e-commerce platform with advanced filtering and seamless checkout.',
      tech: ['Shopify', 'React', 'TailwindCSS'],
      results: '250% increase in online sales',
      link: '#',
    },
    {
      id: 2,
      title: 'TechCorp Solutions',
      category: 'Corporate',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop',
      description: 'Professional corporate website for a leading technology consulting firm.',
      tech: ['WordPress', 'PHP', 'MySQL'],
      results: '180% more qualified leads',
      link: '#',
    },
    {
      id: 3,
      title: 'Gourmet Restaurant',
      category: 'Hospitality',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop',
      description: 'Beautiful restaurant website with online reservation and menu showcase.',
      tech: ['React', 'Node.js', 'MongoDB'],
      results: '300% increase in reservations',
      link: '#',
    },
    {
      id: 4,
      title: 'StartupHub Platform',
      category: 'Tech',
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&h=600&fit=crop',
      description: 'Modern SaaS landing page with interactive demos and pricing calculator.',
      tech: ['Next.js', 'TypeScript', 'Stripe'],
      results: '500+ sign-ups in first month',
      link: '#',
    },
    {
      id: 5,
      title: 'HealthCare Plus',
      category: 'Healthcare',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop',
      description: 'Patient portal and appointment booking system for medical practice.',
      tech: ['React', 'Firebase', 'TailwindCSS'],
      results: '70% reduction in phone calls',
      link: '#',
    },
    {
      id: 6,
      title: 'Global Logistics Co',
      category: 'Corporate',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=600&fit=crop',
      description: 'Enterprise website with real-time tracking and customer dashboard.',
      tech: ['Vue.js', 'Laravel', 'PostgreSQL'],
      results: '95% customer satisfaction',
      link: '#',
    },
    {
      id: 7,
      title: 'Artisan Marketplace',
      category: 'E-Commerce',
      image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800&h=600&fit=crop',
      description: 'Multi-vendor marketplace for handcrafted products with seller dashboard.',
      tech: ['WooCommerce', 'WordPress', 'Dokan'],
      results: '150+ active vendors',
      link: '#',
    },
    {
      id: 8,
      title: 'AI Innovation Labs',
      category: 'Tech',
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&h=600&fit=crop',
      description: 'Cutting-edge website showcasing AI products with interactive demos.',
      tech: ['React', 'Three.js', 'WebGL'],
      results: 'Featured in TechCrunch',
      link: '#',
    },
    {
      id: 9,
      title: 'Boutique Hotel Chain',
      category: 'Hospitality',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop',
      description: 'Luxury hotel booking platform with virtual tours and concierge chat.',
      tech: ['Next.js', 'Sanity CMS', 'Stripe'],
      results: '400% increase in direct bookings',
      link: '#',
    },
  ]

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(project => project.category === filter)

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                filter === category
                  ? 'bg-accent text-primary shadow-lg scale-105'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative overflow-hidden rounded-2xl shadow-xl cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/70 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <div className="text-accent font-semibold mb-2">{project.category}</div>
                  <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                  <p className="text-gray-300 text-sm mb-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    {project.description}
                  </p>
                  <div className="flex items-center space-x-2 text-accent opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="font-semibold">View Details</span>
                    <ExternalLink className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Project Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ scale: 0.9, y: 50 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 50 }}
                className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-96 object-cover"
                />
                <div className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-accent font-semibold">{selectedProject.category}</span>
                    <button
                      onClick={() => setSelectedProject(null)}
                      className="text-gray-500 hover:text-gray-700 text-2xl"
                    >
                      ×
                    </button>
                  </div>
                  <h2 className="text-4xl font-bold text-primary mb-4">{selectedProject.title}</h2>
                  <p className="text-gray-600 text-lg mb-6">{selectedProject.description}</p>
                  
                  <div className="mb-6">
                    <h3 className="text-xl font-bold text-primary mb-3 flex items-center">
                      <Code className="w-5 h-5 mr-2 text-accent" />
                      Technologies Used
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tech.map((tech, index) => (
                        <span
                          key={index}
                          className="bg-accent/10 text-accent px-4 py-2 rounded-full font-semibold"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="bg-accent/5 border-l-4 border-accent p-6 rounded-r-lg mb-6">
                    <h3 className="text-xl font-bold text-primary mb-2">Results</h3>
                    <p className="text-gray-700 text-lg">{selectedProject.results}</p>
                  </div>

                  <a
                    href={selectedProject.link}
                    className="inline-flex items-center space-x-2 bg-accent text-primary px-8 py-4 rounded-full font-bold hover:bg-primary hover:text-accent transition-all duration-300"
                  >
                    <span>Visit Website</span>
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
