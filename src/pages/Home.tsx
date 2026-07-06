import { motion } from 'framer-motion';
import { ArrowRight, Target, Users, Award, TrendingUp } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import SectionHeading from '../components/SectionHeading';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32 pb-20">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070"
            alt="Fitness training"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/80 via-[#080808]/60 to-[#080808]" />
        </div>

        {/* Orange Glow Effect */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#FF6A00] rounded-full blur-[150px] opacity-20" />

        {/* Content */}
        <div className="relative z-10 container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-[#FF6A00] font-semibold text-base md:text-lg uppercase tracking-wider mb-6"
            >
              Premium Boutique Fitness
            </motion.p>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold text-white mb-8 leading-tight"
            >
              Elevate<br />Every Rep
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-xl md:text-2xl text-[#A3A3A3] max-w-3xl mx-auto leading-relaxed mb-12"
            >
              Transform your fitness journey with personalized coaching, premium facilities, and a community that pushes you to new heights.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Button to="/book-trial" size="lg">
                Book Free Trial
                <ArrowRight size={20} />
              </Button>
              <Button to="/programs" variant="outline" size="lg">
                Explore Programs
              </Button>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
        >
          <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-3 bg-[#FF6A00] rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <SectionHeading
                subtitle="About Us"
                title="Where Elite Training Meets Premium Experience"
                centered={false}
              />
              <p className="text-[#A3A3A3] text-lg leading-relaxed mt-6 mb-8">
                Elevation Club is more than just a gym. We're a community of driven individuals committed to pushing boundaries and achieving excellence. Our world-class coaches, state-of-the-art equipment, and personalized approach ensure every member reaches their peak potential.
              </p>
              <div className="space-y-4">
                {[
                  { icon: Target, text: 'Personalized Training Programs' },
                  { icon: Users, text: 'Expert Coaching Team' },
                  { icon: Award, text: 'Premium Facilities' },
                  { icon: TrendingUp, text: 'Proven Results' },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className="flex items-center gap-4"
                  >
                    <div className="w-12 h-12 bg-[#FF6A00]/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-6 h-6 text-[#FF6A00]" />
                    </div>
                    <span className="text-white text-lg">{item.text}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1975"
                  alt="Gym interior"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808] to-transparent" />
              </div>
              <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-[#FF6A00] rounded-full blur-[80px] opacity-30" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Programs Preview */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-transparent via-[#0A0A0A] to-transparent">
        <div className="container mx-auto px-6">
          <SectionHeading
            subtitle="Training Programs"
            title="Designed for Your Goals"
            className="mb-16"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {[
              {
                title: 'Strength Training',
                description: 'Build lean muscle and increase power with progressive overload programs.',
                image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070',
              },
              {
                title: 'HIIT Sessions',
                description: 'High-intensity workouts designed to burn fat and boost metabolism.',
                image: 'https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?q=80&w=2025',
              },
              {
                title: 'Personal Training',
                description: 'One-on-one coaching tailored to your specific fitness journey.',
                image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070',
              },
            ].map((program, index) => (
              <Card key={index} className="overflow-hidden p-0">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={program.image}
                    alt={program.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] to-transparent" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-white mb-3">{program.title}</h3>
                  <p className="text-[#A3A3A3] mb-4">{program.description}</p>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button to="/programs" variant="outline" size="lg">
              View All Programs
              <ArrowRight size={20} />
            </Button>
          </div>
        </div>
      </section>

      {/* Membership Preview */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-6">
          <SectionHeading
            subtitle="Membership"
            title="Find Your Perfect Plan"
            className="mb-16"
          />

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              { name: 'Starter', price: '89', features: ['4 Sessions/Week', 'Group Classes', 'Locker Access'] },
              { name: 'Performance', price: '159', features: ['Unlimited Sessions', 'Personal Training', 'Nutrition Plan'], featured: true },
              { name: 'Elite', price: '299', features: ['All Performance', '1-on-1 Coaching', 'Recovery Zone'] },
            ].map((plan, index) => (
              <Card key={index} className={`p-8 ${plan.featured ? 'border-[#FF6A00] relative' : ''}`}>
                {plan.featured && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#FF6A00] text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </div>
                )}
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-5xl font-bold text-white">${plan.price}</span>
                  <span className="text-[#A3A3A3]">/month</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="text-[#A3A3A3] flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-[#FF6A00] rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button to="/membership" size="lg">
              View All Plans
              <ArrowRight size={20} />
            </Button>
          </div>
        </div>
      </section>

      {/* Coaches Preview */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-transparent via-[#0A0A0A] to-transparent">
        <div className="container mx-auto px-6">
          <SectionHeading
            subtitle="Expert Coaches"
            title="Train with the Best"
            className="mb-16"
          />

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              { name: 'Marcus Chen', role: 'Strength & Conditioning', image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=1974' },
              { name: 'Sarah Miller', role: 'HIIT Specialist', image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=1974' },
              { name: 'James Rodriguez', role: 'Mobility Coach', image: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=2070' },
            ].map((coach, index) => (
              <Card key={index} className="overflow-hidden p-0">
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={coach.image}
                    alt={coach.name}
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <h3 className="text-2xl font-bold text-white mb-1">{coach.name}</h3>
                    <p className="text-[#FF6A00] font-semibold">{coach.role}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button to="/coaches" variant="outline" size="lg">
              Meet All Coaches
              <ArrowRight size={20} />
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-6">
          <SectionHeading
            subtitle="Success Stories"
            title="What Our Members Say"
            className="mb-16"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: 'Alex Thompson',
                text: 'Elevation Club transformed not just my body, but my entire mindset. The coaches genuinely care about your progress.',
                role: 'Member for 2 years',
              },
              {
                name: 'Emily Davis',
                text: 'Best investment I\'ve made in myself. The community here is incredible, and the results speak for themselves.',
                role: 'Member for 1 year',
              },
              {
                name: 'Michael Park',
                text: 'From complete beginner to hitting PRs I never thought possible. The personalized approach makes all the difference.',
                role: 'Member for 8 months',
              },
            ].map((testimonial, index) => (
              <Card key={index} className="p-8">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-[#FF6A00]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-[#A3A3A3] mb-6 leading-relaxed">{testimonial.text}</p>
                <div>
                  <p className="text-white font-bold">{testimonial.name}</p>
                  <p className="text-[#FF6A00] text-sm">{testimonial.role}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-6">
          <Card className="relative overflow-hidden p-12 md:p-20 text-center" gradient>
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#FF6A00] rounded-full blur-[150px] opacity-20" />
            <div className="relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                  Ready to Elevate?
                </h2>
                <p className="text-xl text-[#A3A3A3] mb-10 max-w-2xl mx-auto">
                  Start your transformation today with a complimentary trial session.
                </p>
                <Button to="/book-trial" size="lg">
                  Book Your Free Trial
                  <ArrowRight size={20} />
                </Button>
              </motion.div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
