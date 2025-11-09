import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Calendar, User, ArrowRight, Search } from 'lucide-react'
import { useState } from 'react'

export default function Blog() {
  return (
    <div className="pt-20">
      <HeroSection />
      <BlogGrid />
    </div>
  )
}

function HeroSection() {
  const [searchQuery, setSearchQuery] = useState('')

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
            Our <span className="text-gradient">Blog</span>
          </h1>
          <p className="text-xl text-gray-300 mb-8">
            Tips, insights, and news about web design, development, and digital marketing
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles..."
              className="w-full px-6 py-4 pr-14 rounded-full text-gray-700 focus:outline-none focus:ring-2 focus:ring-accent"
            />
            <button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-accent text-primary w-10 h-10 rounded-full flex items-center justify-center hover:bg-primary hover:text-accent transition-all">
              <Search className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function BlogGrid() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = ['All', 'Web Design', 'WordPress', 'SEO', 'E-Commerce', 'Tips & Tricks']

  const blogPosts = [
    {
      id: 1,
      title: '10 Web Design Trends to Watch in 2024',
      excerpt: 'Discover the latest web design trends that will shape the digital landscape this year, from AI-powered interfaces to immersive 3D experiences.',
      category: 'Web Design',
      author: 'Sarah Johnson',
      date: 'Jan 15, 2024',
      image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&h=600&fit=crop',
      readTime: '5 min read',
    },
    {
      id: 2,
      title: 'WordPress Security Best Practices',
      excerpt: 'Learn how to protect your WordPress website from hackers and malware with these essential security measures and plugins.',
      category: 'WordPress',
      author: 'Michael Chen',
      date: 'Jan 12, 2024',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=600&fit=crop',
      readTime: '7 min read',
    },
    {
      id: 3,
      title: 'SEO Guide for Small Businesses',
      excerpt: 'A comprehensive guide to improving your website\'s search engine rankings and attracting more organic traffic.',
      category: 'SEO',
      author: 'David Kim',
      date: 'Jan 10, 2024',
      image: 'https://images.unsplash.com/photo-1432888622747-4eb9a8f2c293?w=800&h=600&fit=crop',
      readTime: '10 min read',
    },
    {
      id: 4,
      title: 'Building a Successful E-Commerce Store',
      excerpt: 'Essential tips and strategies for launching and growing a profitable online store that converts visitors into customers.',
      category: 'E-Commerce',
      author: 'Emily Rodriguez',
      date: 'Jan 8, 2024',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop',
      readTime: '8 min read',
    },
    {
      id: 5,
      title: 'The Power of Mobile-First Design',
      excerpt: 'Why mobile-first design is crucial for modern websites and how to implement it effectively for better user experience.',
      category: 'Web Design',
      author: 'Alex Thompson',
      date: 'Jan 5, 2024',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop',
      readTime: '6 min read',
    },
    {
      id: 6,
      title: 'Speed Optimization Techniques',
      excerpt: 'Practical tips to make your website load faster and improve user experience, SEO rankings, and conversion rates.',
      category: 'Tips & Tricks',
      author: 'Lisa Anderson',
      date: 'Jan 3, 2024',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
      readTime: '9 min read',
    },
    {
      id: 7,
      title: 'WordPress vs Custom Development',
      excerpt: 'Comparing WordPress and custom development to help you choose the right solution for your business website.',
      category: 'WordPress',
      author: 'James Wilson',
      date: 'Dec 28, 2023',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=600&fit=crop',
      readTime: '7 min read',
    },
    {
      id: 8,
      title: 'Local SEO Strategies That Work',
      excerpt: 'Boost your local business visibility with these proven local SEO strategies and Google My Business optimization tips.',
      category: 'SEO',
      author: 'Maria Garcia',
      date: 'Dec 25, 2023',
      image: 'https://images.unsplash.com/photo-1557838923-2985c318be48?w=800&h=600&fit=crop',
      readTime: '8 min read',
    },
    {
      id: 9,
      title: 'Conversion Rate Optimization Tips',
      excerpt: 'Learn how to optimize your website to convert more visitors into customers with these proven CRO techniques.',
      category: 'Tips & Tricks',
      author: 'Robert Kim',
      date: 'Dec 22, 2023',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
      readTime: '6 min read',
    },
  ]

  const filteredPosts = selectedCategory === 'All'
    ? blogPosts
    : blogPosts.filter(post => post.category === selectedCategory)

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-accent text-primary shadow-lg scale-105'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 card-hover group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-accent text-primary px-4 py-2 rounded-full text-sm font-semibold">
                    {post.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <User className="w-4 h-4" />
                    <span>{post.author}</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-primary mb-3 group-hover:text-accent transition-colors">
                  {post.title}
                </h3>

                <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">{post.readTime}</span>
                  <button className="inline-flex items-center space-x-2 text-accent font-semibold hover:underline">
                    <span>Read More</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Load More Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <button className="bg-primary text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-accent hover:text-primary transition-all duration-300 transform hover:scale-105">
            Load More Articles
          </button>
        </motion.div>
      </div>
    </section>
  )
}
