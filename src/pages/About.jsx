import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  Target,
  Users,
  Lightbulb,
  Heart,
  Award,
  TrendingUp,
} from "lucide-react";

export default function About() {
  return (
    <div className="pt-20">
      <HeroSection />
      <MissionSection />
      <TeamSection />
      <ValuesSection />
      <StatsSection />
    </div>
  );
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
            Turning Ideas Into Powerful{" "}
            <span className="text-gradient">Web Experiences</span>
          </h1>
          <p className="text-xl text-gray-300">
            We're a team of passionate designers, developers, and digital
            strategists dedicated to helping businesses succeed online.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function MissionSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              Our Mission
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              At Next Era Sites, we believe every business deserves a website
              that not only looks stunning but drives real results. Our mission
              is to empower businesses with cutting-edge web solutions that help
              them grow, engage their audience, and achieve their goals.
            </p>
            <p className="text-lg text-gray-600 mb-6">
              We combine creativity with technical expertise to deliver websites
              that are fast, secure, and optimized for conversions. From
              startups to established enterprises, we've helped over 50
              businesses transform their online presence.
            </p>
            <div className="bg-accent/10 border-l-4 border-accent p-6 rounded-r-lg">
              <p className="text-lg font-semibold text-primary">
                "We don't just build websites. We build digital experiences that
                leave lasting impressions."
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop"
              alt="Team collaboration"
              className="rounded-2xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -right-6 bg-accent text-primary p-8 rounded-2xl shadow-xl">
              <div className="text-4xl font-bold mb-2">50+</div>
              <div className="font-semibold">Satisfied Clients Globally</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function TeamSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const team = [
    {
      name: "Alex Thompson",
      role: "Founder & Lead Developer",
      image: "https://i.pravatar.cc/300?img=12",
      bio: "Full-stack developer with 10+ years of experience building scalable web applications.",
    },
    {
      name: "Jessica Martinez",
      role: "UI/UX Designer",
      image: "https://i.pravatar.cc/300?img=45",
      bio: "Award-winning designer specializing in creating intuitive and beautiful user experiences.",
    },
    {
      name: "David Kim",
      role: "SEO Specialist",
      image: "https://i.pravatar.cc/300?img=33",
      bio: "SEO expert helping businesses rank higher and drive organic traffic to their websites.",
    },
  ];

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
            Meet Our Team
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Talented professionals dedicated to bringing your vision to life
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 card-hover"
            >
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-80 object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl font-bold text-primary mb-2">
                  {member.name}
                </h3>
                <p className="text-accent font-semibold mb-4">{member.role}</p>
                <p className="text-gray-600">{member.bio}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ValuesSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const values = [
    {
      icon: Target,
      title: "Results-Driven",
      description:
        "We focus on delivering measurable results that impact your bottom line.",
    },
    {
      icon: Users,
      title: "Client-Focused",
      description:
        "Your success is our success. We work closely with you every step of the way.",
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description:
        "We stay ahead of trends and use cutting-edge technology to build better websites.",
    },
    {
      icon: Heart,
      title: "Passion",
      description:
        "We love what we do, and it shows in the quality of our work.",
    },
    {
      icon: Award,
      title: "Excellence",
      description:
        "We never compromise on quality and always strive for perfection.",
    },
    {
      icon: TrendingUp,
      title: "Growth",
      description:
        "We help businesses grow by creating websites that convert visitors into customers.",
    },
  ];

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
            Our Core Values
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            The principles that guide everything we do
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gray-50 p-8 rounded-2xl hover:bg-accent/5 transition-all duration-300"
            >
              <div className="w-16 h-16 bg-accent/10 rounded-xl flex items-center justify-center mb-6">
                <value.icon className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-4">
                {value.title}
              </h3>
              <p className="text-gray-600">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StatsSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const stats = [
    { number: "50+", label: "Happy Clients" },
    { number: "100+", label: "Projects Completed" },
    { number: "10+", label: "Years Experience" },
    { number: "5★", label: "Average Rating" },
  ];

  return (
    <section ref={ref} className="py-20 gradient-bg">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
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
  );
}
