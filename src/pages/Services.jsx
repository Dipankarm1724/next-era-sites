import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Link } from 'react-router-dom'
import { 
  Palette, Code, ShoppingCart, Search, Zap, Wrench,
  CheckCircle, ArrowRight, Smartphone, Globe, Lock, BarChart
} from 'lucide-react'

export default function Services() {
  return (
    <div className="pt-20">
      <HeroSection />
      <ServicesGrid />
      <ProcessPreview />
      <CTASection />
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
            Our <span className="text-gradient">Services</span>
          </h1>
          <p className="text-xl text-gray-300">
            Comprehensive web solutions designed to help your business thrive in the digital world
          </p>
        </motion.div>
      </div>
    </section>
  )
}

function ServicesGrid() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const services = [
    {
      icon: Palette,
      title: 'Website Design',
      description: 'We design visually stunning, mobile-friendly websites that engage your audience and reflect your brand identity.',
      features: [
        'Custom UI/UX Design',
        'Mobile-First Approach',
        'Brand Integration',
        'User Research & Testing',
        'Wireframing & Prototyping',
      ],
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Code,
      title: 'WordPress Development',
      description: 'From blogs to business websites — fully customizable, easy-to-manage WordPress builds that scale with your business.',
      features: [
        'Custom Theme Development',
        'Plugin Integration',
        'Content Management',
        'Performance Optimization',
        'Security Hardening',
      ],
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: ShoppingCart,
      title: 'E-Commerce Development',
      description: 'Shopify and WooCommerce stores built to convert visitors into customers with seamless checkout experiences.',
      features: [
        'Product Catalog Setup',
        'Payment Gateway Integration',
        'Inventory Management',
        'Shopping Cart Optimization',
        'Order Management System',
      ],
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Search,
      title: 'SEO & Speed Optimization',
      description: 'Rank higher and load faster — we ensure your site performs perfectly on search engines and delivers great UX.',
      features: [
        'On-Page SEO',
        'Technical SEO Audit',
        'Performance Optimization',
        'Core Web Vitals',
        'Schema Markup',
      ],
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: Smartphone,
      title: 'Responsive Design',
      description: 'Your website will look perfect on all devices — desktop, tablet, and mobile with pixel-perfect responsiveness.',
      features: [
        'Mobile Optimization',
        'Cross-Browser Testing',
        'Touch-Friendly Interface',
        'Adaptive Layouts',
        'Progressive Web Apps',
      ],
      color: 'from-indigo-500 to-purple-500',
    },
    {
      icon: Wrench,
      title: 'Maintenance & Support',
      description: 'Stay stress-free with ongoing updates, backups, and security monitoring to keep your site running smoothly.',
      features: [
        'Regular Updates',
        'Security Monitoring',
        'Automated Backups',
        'Bug Fixes',
        '24/7 Support',
      ],
      color: 'from-yellow-500 to-orange-500',
    },
  ]

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 border border-gray-100"
            >
              <div className={`h-2 bg-gradient-to-r ${service.color}`} />
              <div className="p-8">
                <div className="w-16 h-16 bg-accent/10 rounded-xl flex items-center justify-center mb-6">
                  <service.icon className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-3xl font-bold text-primary mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6 text-lg">{service.description}</p>
                
                <div className="space-y-3 mb-6">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>

                <Link
                  to="/contact"
                  className="inline-flex items-center space-x-2 text-accent font-semibold hover:underline"
                >
                  <span>Get Started</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProcessPreview() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const steps = [
    {
      icon: Globe,
      title: 'Discovery',
      description: 'We learn about your business, goals, and target audience.',
    },
    {
      icon: Palette,
      title: 'Design',
      description: 'Create beautiful mockups and prototypes for your approval.',
    },
    {
      icon: Code,
      title: 'Development',
      description: 'Build your website with clean, efficient code.',
    },
    {
      icon: Zap,
      title: 'Launch',
      description: 'Deploy your site and ensure everything runs smoothly.',
    },
  ]

  return (
    <section ref={ref} className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Our Process
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A streamlined approach to delivering exceptional results
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="relative mb-6">
                <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
                  <step.icon className="w-10 h-10 text-accent" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-accent text-primary rounded-full flex items-center justify-center font-bold">
                  {index + 1}
                </div>
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12"
        >
          <Link
            to="/process"
            className="inline-flex items-center space-x-2 text-accent font-semibold text-lg hover:underline"
          >
            <span>Learn More About Our Process</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

function CTASection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const benefits = [
    { icon: Lock, text: 'Secure & Reliable' },
    { icon: Zap, text: 'Fast Performance' },
    { icon: BarChart, text: 'SEO Optimized' },
    { icon: Smartphone, text: 'Mobile Responsive' },
  ]

  return (
    <section ref={ref} className="py-20 gradient-bg">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Let's discuss your project and create something amazing together
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex flex-col items-center"
              >
                <benefit.icon className="w-8 h-8 text-accent mb-2" />
                <span className="text-white text-sm">{benefit.text}</span>
              </motion.div>
            ))}
          </div>

          <Link
            to="/contact"
            className="inline-block bg-accent text-primary px-10 py-5 rounded-full font-bold text-xl hover:bg-white transition-all duration-300 transform hover:scale-105 shadow-xl"
          >
            Request a Free Quote
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
