import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import PageHero from '../components/PageHero';
import Card from '../components/Card';
import Button from '../components/Button';

const galleryImages = [
  {
    url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070',
    title: 'Training Floor',
    category: 'Facility',
    span: 'col-span-2 row-span-2',
  },
  {
    url: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1975',
    title: 'Strength Zone',
    category: 'Facility',
    span: 'col-span-1 row-span-1',
  },
  {
    url: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070',
    title: 'Power Training',
    category: 'Training',
    span: 'col-span-1 row-span-1',
  },
  {
    url: 'https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?q=80&w=2025',
    title: 'HIIT Session',
    category: 'Classes',
    span: 'col-span-1 row-span-2',
  },
  {
    url: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070',
    title: 'Personal Training',
    category: 'Training',
    span: 'col-span-1 row-span-1',
  },
  {
    url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2020',
    title: 'Yoga Studio',
    category: 'Recovery',
    span: 'col-span-1 row-span-1',
  },
  {
    url: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070',
    title: 'Functional Area',
    category: 'Facility',
    span: 'col-span-2 row-span-1',
  },
  {
    url: 'https://images.unsplash.com/photo-1549576490-b0b4831ef60a?q=80&w=2070',
    title: 'Cardio Zone',
    category: 'Equipment',
    span: 'col-span-1 row-span-1',
  },
  {
    url: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=2069',
    title: 'Group Class',
    category: 'Classes',
    span: 'col-span-1 row-span-1',
  },
  {
    url: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=2070',
    title: 'Recovery Lounge',
    category: 'Recovery',
    span: 'col-span-1 row-span-2',
  },
  {
    url: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?q=80&w=2069',
    title: 'Free Weights',
    category: 'Equipment',
    span: 'col-span-1 row-span-1',
  },
  {
    url: 'https://images.unsplash.com/photo-1593476087123-36d1de271f08?q=80&w=2069',
    title: 'Team Training',
    category: 'Community',
    span: 'col-span-1 row-span-1',
  },
];

const categories = ['All', 'Facility', 'Training', 'Classes', 'Equipment', 'Recovery', 'Community'];

export default function Gallery() {
  return (
    <div className="min-h-screen pt-32">
      <PageHero
        subtitle="Gallery"
        title="Inside Elevation Club"
        description="Explore our premium facilities, passionate community, and transformative training environment."
        image="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070"
      />

      {/* Filter Tabs */}
      <section className="py-12 sticky top-28 z-40 bg-[#080808]/80 backdrop-blur-xl border-b border-white/5">
        <div className="container mx-auto px-6">
          <div className="flex overflow-x-auto gap-3 pb-2 scrollbar-hide">
            {categories.map((category, index) => (
              <motion.button
                key={index}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`px-6 py-2.5 rounded-full font-semibold whitespace-nowrap transition-all duration-300 ${
                  index === 0
                    ? 'bg-[#FF6A00] text-white shadow-lg'
                    : 'bg-white/5 text-[#A3A3A3] hover:bg-white/10 hover:text-white'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Masonry Gallery */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-[250px]">
            {galleryImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
                className={image.span}
              >
                <Card hover={true} className="group relative overflow-hidden h-full p-0 cursor-pointer">
                  <img
                    src={image.url}
                    alt={image.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/40 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />
                  
                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="inline-block px-3 py-1 bg-[#FF6A00]/80 backdrop-blur-sm rounded-full text-xs font-semibold text-white mb-2">
                      {image.category}
                    </span>
                    <h3 className="text-xl font-bold text-white">{image.title}</h3>
                  </div>

                  {/* Hover Icon */}
                  <div className="absolute top-4 right-4 w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                    </svg>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-[#0A0A0A] to-transparent">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { number: '15,000', label: 'Sq Ft Facility', suffix: '+' },
              { number: '200', label: 'Premium Equipment', suffix: '+' },
              { number: '50', label: 'Weekly Classes', suffix: '+' },
              { number: '1,000', label: 'Active Members', suffix: '+' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <Card className="p-8 text-center">
                  <div className="text-5xl md:text-6xl font-bold text-white mb-2">
                    {stat.number}
                    <span className="text-[#FF6A00]">{stat.suffix}</span>
                  </div>
                  <p className="text-[#A3A3A3] text-lg">{stat.label}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Spaces */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-[#FF6A00] font-semibold text-sm uppercase tracking-wider mb-3 block">
                Featured Spaces
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Designed for Performance
              </h2>
              <p className="text-[#A3A3A3] text-lg leading-relaxed mb-8">
                Every square foot of Elevation Club is purposefully designed to inspire, motivate, and elevate your training experience. From our state-of-the-art strength zones to our peaceful recovery lounges, we've created spaces that support every aspect of your fitness journey.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  '15,000 sq ft of premium training space',
                  'Natural lighting throughout',
                  'Climate-controlled environment',
                  'Private recovery & meditation rooms',
                  'Professional locker rooms with amenities',
                  'Member lounge & café',
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-[#FF6A00] rounded-full" />
                    <span className="text-white">{item}</span>
                  </li>
                ))}
              </ul>
              <Button to="/book-trial" size="lg">
                Visit Us
                <ArrowRight size={20} />
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <img
                    src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1975"
                    alt="Facility 1"
                    className="w-full h-64 object-cover rounded-2xl"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=2070"
                    alt="Facility 2"
                    className="w-full h-80 object-cover rounded-2xl"
                  />
                </div>
                <div className="space-y-4 pt-12">
                  <img
                    src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070"
                    alt="Facility 3"
                    className="w-full h-80 object-cover rounded-2xl"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2020"
                    alt="Facility 4"
                    className="w-full h-64 object-cover rounded-2xl"
                  />
                </div>
              </div>
              <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-[#FF6A00] rounded-full blur-[80px] opacity-30" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-6">
          <Card className="relative overflow-hidden p-12 md:p-20 text-center" gradient>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FF6A00] rounded-full blur-[150px] opacity-20" />
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Experience It Yourself
              </h2>
              <p className="text-xl text-[#A3A3A3] mb-10 max-w-2xl mx-auto">
                Tour our facility and see why members call Elevation Club their second home.
              </p>
              <Button to="/book-trial" size="lg">
                Schedule a Tour
                <ArrowRight size={20} />
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
