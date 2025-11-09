import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Star, Quote } from 'lucide-react'

export default function Testimonials() {
  return (
    <div className="pt-20">
      <HeroSection />
      <TestimonialsGrid />
      <VideoTestimonials />
      <StatsSection />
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
            Client <span className="text-gradient">Testimonials</span>
          </h1>
          <p className="text-xl text-gray-300">
            Don't just take our word for it. Here's what our clients have to say about working with us.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

function TestimonialsGrid() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'CEO, TechStart Inc',
      image: 'https://i.pravatar.cc/150?img=1',
      rating: 5,
      text: 'Next Era Sites transformed our online presence completely. The website they built is not only beautiful but has increased our conversions by 150%. The team was professional, responsive, and delivered ahead of schedule. Highly recommend!',
      project: 'Corporate Website',
    },
    {
      name: 'Michael Chen',
      role: 'Founder, FoodHub',
      image: 'https://i.pravatar.cc/150?img=2',
      rating: 5,
      text: 'Working with Next Era Sites was an absolute pleasure. They understood our vision perfectly and brought it to life with stunning design and flawless functionality. Our online reservations have tripled since the new site launched!',
      project: 'Restaurant Website',
    },
    {
      name: 'Emily Rodriguez',
      role: 'Marketing Director, StyleCo',
      image: 'https://i.pravatar.cc/150?img=3',
      rating: 5,
      text: 'The team at Next Era Sites is amazing! They created a stunning e-commerce site that our customers love. Sales have never been better, and the site is so easy to manage. Worth every penny!',
      project: 'E-Commerce Store',
    },
    {
      name: 'David Thompson',
      role: 'Owner, FitLife Gym',
      image: 'https://i.pravatar.cc/150?img=4',
      rating: 5,
      text: 'I was blown away by the quality and speed of delivery. My new website looks professional, loads fast, and has helped us attract more members. The SEO work they did has us ranking #1 for our main keywords!',
      project: 'Fitness Website',
    },
    {
      name: 'Lisa Anderson',
      role: 'Director, Green Earth NGO',
      image: 'https://i.pravatar.cc/150?img=5',
      rating: 5,
      text: 'Next Era Sites helped us create a website that truly represents our mission. The design is beautiful, and the donation system works perfectly. We\'ve seen a 200% increase in online donations since launch.',
      project: 'Non-Profit Website',
    },
    {
      name: 'James Wilson',
      role: 'Founder, LegalPro',
      image: 'https://i.pravatar.cc/150?img=6',
      rating: 5,
      text: 'Professional, reliable, and incredibly talented. They built us a sophisticated website that positions us as industry leaders. Client inquiries have increased significantly, and we couldn\'t be happier.',
      project: 'Law Firm Website',
    },
    {
      name: 'Maria Garcia',
      role: 'Owner, Artisan Crafts',
      image: 'https://i.pravatar.cc/150?img=7',
      rating: 5,
      text: 'The e-commerce platform they built for my handmade crafts business is perfect! It\'s easy to use, looks beautiful, and my sales have doubled. The ongoing support has been excellent too.',
      project: 'Artisan Marketplace',
    },
    {
      name: 'Robert Kim',
      role: 'CEO, CloudTech Solutions',
      image: 'https://i.pravatar.cc/150?img=8',
      rating: 5,
      text: 'Next Era Sites delivered a cutting-edge website that perfectly showcases our tech products. The interactive demos and smooth animations are impressive. Our lead generation has increased by 180%.',
      project: 'Tech Company Website',
    },
    {
      name: 'Amanda Foster',
      role: 'Manager, Luxury Hotels',
      image: 'https://i.pravatar.cc/150?img=9',
      rating: 5,
      text: 'The booking platform they created for our hotel chain is exceptional. The virtual tours are stunning, and direct bookings have increased by 400%. Best investment we\'ve made in our digital presence.',
      project: 'Hotel Booking Platform',
    },
  ]

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all duration-300 relative"
            >
              <Quote className="absolute top-4 right-4 w-12 h-12 text-accent/10" />
              
              <div className="flex items-center mb-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full mr-4"
                />
                <div>
                  <h4 className="font-bold text-primary text-lg">{testimonial.name}</h4>
                  <p className="text-gray-600 text-sm">{testimonial.role}</p>
                </div>
              </div>

              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>

              <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>

              <div className="pt-4 border-t border-gray-100">
                <span className="text-accent font-semibold text-sm">{testimonial.project}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function VideoTestimonials() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const videos = [
    {
      name: 'John Martinez',
      role: 'CEO, Digital Innovations',
      thumbnail: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=300&fit=crop',
    },
    {
      name: 'Rachel Green',
      role: 'Founder, EcoStore',
      thumbnail: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=300&fit=crop',
    },
    {
      name: 'Tom Harris',
      role: 'Director, HealthPlus',
      thumbnail: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=300&fit=crop',
    },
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
            Video Testimonials
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Hear directly from our clients about their experience
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {videos.map((video, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative group cursor-pointer rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all"
            >
              <img
                src={video.thumbnail}
                alt={video.name}
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-primary/60 group-hover:bg-primary/40 transition-all flex items-center justify-center">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <div className="w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-primary border-b-8 border-b-transparent ml-1" />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary to-transparent p-6 text-white">
                <h4 className="font-bold text-lg">{video.name}</h4>
                <p className="text-gray-300 text-sm">{video.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function StatsSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const stats = [
    { number: '50+', label: 'Happy Clients' },
    { number: '5.0', label: 'Average Rating' },
    { number: '100%', label: 'Satisfaction Rate' },
    { number: '98%', label: 'Would Recommend' },
  ]

  return (
    <section ref={ref} className="py-20 gradient-bg">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Trusted by Businesses Worldwide
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-5xl md:text-6xl font-bold text-accent mb-4">
                {stat.number}
              </div>
              <div className="text-xl text-gray-300">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
