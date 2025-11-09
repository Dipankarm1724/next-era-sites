import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Link } from 'react-router-dom'
import { Check, Zap, Star, Crown, ArrowRight } from 'lucide-react'

export default function Pricing() {
  return (
    <div className="pt-20">
      <HeroSection />
      <PricingPlans />
      <AddOns />
      <FAQ />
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
            Simple, Transparent <span className="text-gradient">Pricing</span>
          </h1>
          <p className="text-xl text-gray-300">
            Choose the perfect plan for your business. No hidden fees, no surprises.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

function PricingPlans() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [billingCycle, setBillingCycle] = useState('one-time')

  const plans = [
    {
      name: 'Starter',
      icon: Zap,
      price: billingCycle === 'one-time' ? 299 : 49,
      description: 'Perfect for small businesses and personal websites',
      features: [
        '1-3 Pages',
        'Responsive Design',
        'SEO-Ready',
        'Contact Form',
        'Social Media Integration',
        'Basic Analytics',
        '1 Month Support',
      ],
      popular: false,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      name: 'Business',
      icon: Star,
      price: billingCycle === 'one-time' ? 599 : 99,
      description: 'Ideal for growing businesses that need more features',
      features: [
        '5-7 Pages',
        'Custom Design',
        'Advanced SEO',
        'Blog Integration',
        'Newsletter Signup',
        'Google Analytics',
        'CMS Training',
        '3 Months Support',
      ],
      popular: true,
      color: 'from-purple-500 to-pink-500',
    },
    {
      name: 'E-Commerce',
      icon: Crown,
      price: billingCycle === 'one-time' ? 999 : 149,
      description: 'Complete online store solution with all the bells and whistles',
      features: [
        '10+ Pages',
        'Payment Gateway',
        'Product Management',
        'Inventory System',
        'Customer Accounts',
        'Order Management',
        'Email Marketing',
        '6 Months Support',
      ],
      popular: false,
      color: 'from-orange-500 to-red-500',
    },
  ]

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Billing Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-12"
        >
          <div className="bg-gray-100 rounded-full p-1 inline-flex">
            <button
              onClick={() => setBillingCycle('one-time')}
              className={`px-8 py-3 rounded-full font-semibold transition-all ${
                billingCycle === 'one-time'
                  ? 'bg-accent text-primary shadow-lg'
                  : 'text-gray-600'
              }`}
            >
              One-Time Payment
            </button>
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-8 py-3 rounded-full font-semibold transition-all ${
                billingCycle === 'monthly'
                  ? 'bg-accent text-primary shadow-lg'
                  : 'text-gray-600'
              }`}
            >
              Monthly Maintenance
            </button>
          </div>
        </motion.div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative bg-white rounded-2xl shadow-xl overflow-hidden ${
                plan.popular ? 'ring-4 ring-accent scale-105' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-accent text-primary px-6 py-2 rounded-bl-2xl font-bold">
                  POPULAR
                </div>
              )}

              <div className={`h-2 bg-gradient-to-r ${plan.color}`} />

              <div className="p-8">
                <div className="w-16 h-16 bg-accent/10 rounded-xl flex items-center justify-center mb-6">
                  <plan.icon className="w-8 h-8 text-accent" />
                </div>

                <h3 className="text-3xl font-bold text-primary mb-2">{plan.name}</h3>
                <p className="text-gray-600 mb-6">{plan.description}</p>

                <div className="mb-6">
                  <span className="text-5xl font-bold text-primary">${plan.price}</span>
                  <span className="text-gray-600 ml-2">
                    {billingCycle === 'one-time' ? 'one-time' : '/month'}
                  </span>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start space-x-3">
                      <Check className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/contact"
                  className={`block text-center py-4 rounded-full font-bold transition-all duration-300 ${
                    plan.popular
                      ? 'bg-accent text-primary hover:bg-primary hover:text-accent'
                      : 'bg-gray-100 text-primary hover:bg-accent hover:text-primary'
                  }`}
                >
                  Get Started
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-gray-600 mb-4">Need something custom?</p>
          <Link
            to="/contact"
            className="inline-flex items-center space-x-2 text-accent font-semibold text-lg hover:underline"
          >
            <span>Request a Custom Quote</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

function AddOns() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const addons = [
    { name: 'Additional Page', price: 50 },
    { name: 'Blog Setup', price: 150 },
    { name: 'E-Commerce Integration', price: 300 },
    { name: 'Custom Animations', price: 200 },
    { name: 'Multilingual Support', price: 250 },
    { name: 'Advanced SEO Package', price: 400 },
    { name: 'Email Marketing Setup', price: 150 },
    { name: 'Social Media Integration', price: 100 },
  ]

  return (
    <section ref={ref} className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Add-Ons & Extras
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Enhance your website with additional features
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {addons.map((addon, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all"
            >
              <h4 className="font-bold text-primary mb-2">{addon.name}</h4>
              <p className="text-2xl font-bold text-accent">${addon.price}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FAQ() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      question: 'What\'s included in the monthly maintenance plan?',
      answer: 'Monthly maintenance includes regular updates, security monitoring, automated backups, bug fixes, and priority support. It ensures your website stays secure, fast, and up-to-date.',
    },
    {
      question: 'How long does it take to build a website?',
      answer: 'Most websites are completed within 2-4 weeks, depending on complexity. We\'ll provide a detailed timeline during the discovery phase.',
    },
    {
      question: 'Can I update the website myself after it\'s built?',
      answer: 'Absolutely! We build websites with user-friendly content management systems (CMS) and provide training so you can easily update content yourself.',
    },
    {
      question: 'Do you offer refunds?',
      answer: 'We offer a satisfaction guarantee. If you\'re not happy with the initial designs, we\'ll work with you to make it right or provide a refund within the first 7 days.',
    },
    {
      question: 'What if I need help after the website is launched?',
      answer: 'All plans include post-launch support. You can also opt for our monthly maintenance plan for ongoing assistance, updates, and priority support.',
    },
  ]

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Frequently Asked Questions
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gray-50 rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-100 transition-colors"
              >
                <span className="font-bold text-primary text-lg">{faq.question}</span>
                <span className="text-accent text-2xl">{openIndex === index ? '−' : '+'}</span>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-4">
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              )}
            </motion.div>
          ))}
        </div>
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
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Choose your plan and let's build something amazing together
          </p>
          <Link
            to="/contact"
            className="inline-block bg-accent text-primary px-10 py-5 rounded-full font-bold text-xl hover:bg-white transition-all duration-300 transform hover:scale-105 shadow-xl"
          >
            Start Your Project Today
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
