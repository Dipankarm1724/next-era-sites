import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Link } from 'react-router-dom'
import { 
  Search, Palette, Code, TestTube, Rocket, Headphones,
  CheckCircle, Clock, Users, MessageCircle 
} from 'lucide-react'

export default function Process() {
  return (
    <div className="pt-20">
      <HeroSection />
      <ProcessSteps />
      <Timeline />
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
            Our <span className="text-gradient">Process</span>
          </h1>
          <p className="text-xl text-gray-300">
            A proven, streamlined approach to bringing your vision to life
          </p>
        </motion.div>
      </div>
    </section>
  )
}

function ProcessSteps() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const steps = [
    {
      icon: Search,
      title: 'Discovery',
      subtitle: 'Understanding Your Vision',
      description: 'We start by getting to know your business, goals, target audience, and competitors. This phase includes in-depth consultations and research to ensure we understand exactly what you need.',
      deliverables: [
        'Project kickoff meeting',
        'Competitor analysis',
        'Target audience research',
        'Goals & requirements document',
      ],
      duration: '1-2 days',
    },
    {
      icon: Palette,
      title: 'Design',
      subtitle: 'Creating Visual Magic',
      description: 'Our designers create wireframes and high-fidelity mockups that bring your brand to life. We focus on user experience, aesthetics, and conversion optimization.',
      deliverables: [
        'Wireframes & site structure',
        'Visual design mockups',
        'Style guide & branding',
        'Interactive prototypes',
      ],
      duration: '5-7 days',
    },
    {
      icon: Code,
      title: 'Development',
      subtitle: 'Building Your Website',
      description: 'Our developers transform designs into a fully functional website using clean, efficient code. We ensure your site is fast, secure, and scalable.',
      deliverables: [
        'Responsive frontend development',
        'Backend & database setup',
        'CMS integration',
        'Third-party integrations',
      ],
      duration: '7-14 days',
    },
    {
      icon: TestTube,
      title: 'Testing & QA',
      subtitle: 'Ensuring Perfection',
      description: 'We rigorously test every aspect of your website across devices and browsers. Performance, security, and user experience are all verified.',
      deliverables: [
        'Cross-browser testing',
        'Mobile responsiveness check',
        'Performance optimization',
        'Security audit',
      ],
      duration: '2-3 days',
    },
    {
      icon: Rocket,
      title: 'Launch',
      subtitle: 'Going Live',
      description: 'We deploy your website to production, configure hosting, set up analytics, and ensure everything runs smoothly. Your site is now live!',
      deliverables: [
        'Domain & hosting setup',
        'SSL certificate installation',
        'Analytics integration',
        'SEO configuration',
      ],
      duration: '1-2 days',
    },
    {
      icon: Headphones,
      title: 'Support',
      subtitle: 'Ongoing Assistance',
      description: 'After launch, we provide ongoing support, maintenance, and updates. We\'re here to help your website grow and evolve with your business.',
      deliverables: [
        'Regular updates & backups',
        'Security monitoring',
        'Performance optimization',
        'Priority support',
      ],
      duration: 'Ongoing',
    },
  ]

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            How We Work
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Six simple steps to transform your ideas into a stunning website
          </p>
        </motion.div>

        <div className="space-y-12">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className={`flex flex-col ${
                index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
              } gap-8 items-center`}
            >
              {/* Icon & Number */}
              <div className="flex-shrink-0">
                <div className="relative">
                  <div className="w-32 h-32 bg-accent/10 rounded-full flex items-center justify-center">
                    <step.icon className="w-16 h-16 text-accent" />
                  </div>
                  <div className="absolute -top-4 -right-4 w-12 h-12 bg-accent text-primary rounded-full flex items-center justify-center font-bold text-xl shadow-lg">
                    {index + 1}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 bg-gray-50 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-3xl font-bold text-primary mb-2">{step.title}</h3>
                    <p className="text-accent font-semibold text-lg">{step.subtitle}</p>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-600">
                    <Clock className="w-5 h-5" />
                    <span className="font-semibold">{step.duration}</span>
                  </div>
                </div>
                
                <p className="text-gray-600 text-lg mb-6">{step.description}</p>
                
                <div>
                  <h4 className="font-bold text-primary mb-3">Deliverables:</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {step.deliverables.map((item, idx) => (
                      <div key={idx} className="flex items-start space-x-2">
                        <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Timeline() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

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
            Typical Project Timeline
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Most projects are completed within 2-4 weeks
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-8"
        >
          <div className="space-y-6">
            <div className="flex items-center space-x-4">
              <div className="w-24 font-bold text-accent">Week 1</div>
              <div className="flex-1 h-3 bg-accent rounded-full" />
              <div className="text-gray-600">Discovery & Design</div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="w-24 font-bold text-secondary">Week 2-3</div>
              <div className="flex-1 h-3 bg-secondary rounded-full" />
              <div className="text-gray-600">Development</div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="w-24 font-bold text-primary">Week 4</div>
              <div className="flex-1 h-3 bg-primary rounded-full" />
              <div className="text-gray-600">Testing & Launch</div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-accent/5 rounded-xl">
              <Users className="w-8 h-8 text-accent mx-auto mb-3" />
              <h4 className="font-bold text-primary mb-2">Collaborative</h4>
              <p className="text-gray-600 text-sm">Regular updates and feedback sessions</p>
            </div>
            <div className="text-center p-6 bg-accent/5 rounded-xl">
              <Clock className="w-8 h-8 text-accent mx-auto mb-3" />
              <h4 className="font-bold text-primary mb-2">On Time</h4>
              <p className="text-gray-600 text-sm">We deliver projects on schedule</p>
            </div>
            <div className="text-center p-6 bg-accent/5 rounded-xl">
              <MessageCircle className="w-8 h-8 text-accent mx-auto mb-3" />
              <h4 className="font-bold text-primary mb-2">Transparent</h4>
              <p className="text-gray-600 text-sm">Clear communication throughout</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function CTASection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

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
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Let's discuss your needs and create a custom plan for your website
          </p>
          <Link
            to="/contact"
            className="inline-block bg-accent text-primary px-10 py-5 rounded-full font-bold text-xl hover:bg-white transition-all duration-300 transform hover:scale-105 shadow-xl"
          >
            Schedule a Free Consultation
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
