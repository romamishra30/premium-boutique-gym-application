import { motion } from 'framer-motion';
import { ArrowRight, Award, Clock, Users } from 'lucide-react';
import PageHero from '../components/PageHero';
import Card from '../components/Card';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';

const coaches = [
  {
    name: 'Marcus Chen',
    role: 'Head Coach - Strength & Conditioning',
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=1974',
    specializations: ['Olympic Lifting', 'Powerlifting', 'Hypertrophy'],
    experience: '12 Years',
    certifications: ['CSCS', 'USAW Level 2', 'Precision Nutrition'],
    bio: 'Former competitive powerlifter with a passion for helping clients achieve strength goals they never thought possible. Marcus believes in the compound effect of consistent, intelligent training.',
    achievements: [
      'Coached 50+ clients to their first bodyweight squat',
      'National Powerlifting Champion 2018',
      'Featured in Strength & Conditioning Journal',
    ],
  },
  {
    name: 'Sarah Miller',
    role: 'HIIT & Metabolic Specialist',
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=1974',
    specializations: ['HIIT', 'Metabolic Conditioning', 'Fat Loss'],
    experience: '8 Years',
    certifications: ['NASM-CPT', 'TRX Certified', 'Spin Instructor'],
    bio: 'High-energy coach who designs workouts that push limits while keeping training fun and engaging. Sarah specializes in efficient, results-driven programming for busy professionals.',
    achievements: [
      'Transformed 100+ client body compositions',
      'Former D1 Track Athlete',
      'Created signature HIIT methodology',
    ],
  },
  {
    name: 'James Rodriguez',
    role: 'Mobility & Movement Coach',
    image: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=2070',
    specializations: ['Mobility', 'Movement Quality', 'Injury Prevention'],
    experience: '10 Years',
    certifications: ['FRC Certified', 'SFMA', 'Yoga Alliance RYT-500'],
    bio: 'Movement specialist focused on building resilient, pain-free athletes. James combines eastern and western approaches to create sustainable fitness practices.',
    achievements: [
      'Helped 200+ clients overcome chronic pain',
      'Published author on mobility training',
      'Former physical therapy assistant',
    ],
  },
  {
    name: 'Emily Park',
    role: 'Nutrition & Lifestyle Coach',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976',
    specializations: ['Nutrition Coaching', 'Habit Formation', 'Body Recomposition'],
    experience: '7 Years',
    certifications: ['Precision Nutrition L2', 'ACE Health Coach', 'BS Nutrition Science'],
    bio: 'Believes that sustainable results come from habit change, not extreme diets. Emily takes a compassionate, science-based approach to nutrition and lifestyle transformation.',
    achievements: [
      'Guided 300+ successful transformations',
      'Developed personalized macro protocols',
      'Regular contributor to fitness publications',
    ],
  },
  {
    name: 'Alex Thompson',
    role: 'Performance & Athletic Development',
    image: 'https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?q=80&w=1934',
    specializations: ['Athletic Performance', 'Speed Training', 'Power Development'],
    experience: '9 Years',
    certifications: ['CSCS', 'USATF Level 1', 'FMS Certified'],
    bio: 'Former collegiate athlete who trains clients like competitors. Alex focuses on building explosive power, speed, and sport-specific conditioning.',
    achievements: [
      'Trained 20+ professional athletes',
      'Reduced injury rates by 40% in clients',
      'Speed training methodology creator',
    ],
  },
  {
    name: 'Maya Patel',
    role: 'Mind-Body & Recovery Specialist',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=2071',
    specializations: ['Yoga', 'Meditation', 'Stress Management', 'Recovery'],
    experience: '11 Years',
    certifications: ['E-RYT 500', 'Meditation Teacher', 'Breathwork Certified'],
    bio: 'Integrative wellness coach combining ancient practices with modern science. Maya helps clients find balance between intense training and mindful recovery.',
    achievements: [
      'Led 1000+ yoga classes',
      'Wellness retreat facilitator',
      'Mindfulness app contributor',
    ],
  },
];

export default function Coaches() {
  return (
    <div className="min-h-screen pt-32">
      <PageHero
        subtitle="Expert Coaches"
        title="Meet Your Team"
        description="World-class professionals dedicated to your success, every step of the way."
        image="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1975"
      />

      {/* Coaches Grid */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            {coaches.map((coach, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <Card className="overflow-hidden h-full">
                  <div className="grid md:grid-cols-5 gap-0">
                    {/* Image */}
                    <div className="md:col-span-2 relative h-80 md:h-auto">
                      <img
                        src={coach.image}
                        alt={coach.name}
                        className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] to-transparent opacity-60" />
                    </div>

                    {/* Content */}
                    <div className="md:col-span-3 p-8">
                      <h3 className="text-3xl font-bold text-white mb-1">{coach.name}</h3>
                      <p className="text-[#FF6A00] font-semibold mb-6">{coach.role}</p>

                      <p className="text-[#A3A3A3] leading-relaxed mb-6">{coach.bio}</p>

                      {/* Stats */}
                      <div className="grid grid-cols-3 gap-4 mb-6">
                        <div className="bg-white/5 rounded-lg p-3 text-center">
                          <Clock className="w-5 h-5 text-[#FF6A00] mx-auto mb-1" />
                          <p className="text-white font-bold text-sm">{coach.experience}</p>
                          <p className="text-[#A3A3A3] text-xs">Experience</p>
                        </div>
                        <div className="bg-white/5 rounded-lg p-3 text-center">
                          <Award className="w-5 h-5 text-[#FF6A00] mx-auto mb-1" />
                          <p className="text-white font-bold text-sm">{coach.certifications.length}</p>
                          <p className="text-[#A3A3A3] text-xs">Certs</p>
                        </div>
                        <div className="bg-white/5 rounded-lg p-3 text-center">
                          <Users className="w-5 h-5 text-[#FF6A00] mx-auto mb-1" />
                          <p className="text-white font-bold text-sm">500+</p>
                          <p className="text-[#A3A3A3] text-xs">Clients</p>
                        </div>
                      </div>

                      {/* Specializations */}
                      <div className="mb-6">
                        <p className="text-sm text-[#FF6A00] font-semibold mb-2">SPECIALIZATIONS</p>
                        <div className="flex flex-wrap gap-2">
                          {coach.specializations.map((spec, i) => (
                            <span
                              key={i}
                              className="px-3 py-1 bg-white/5 rounded-full text-sm text-white"
                            >
                              {spec}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Certifications */}
                      <div className="mb-6">
                        <p className="text-sm text-[#FF6A00] font-semibold mb-2">CERTIFICATIONS</p>
                        <div className="flex flex-wrap gap-2">
                          {coach.certifications.map((cert, i) => (
                            <span
                              key={i}
                              className="px-3 py-1 border border-[#FF6A00]/30 rounded-full text-sm text-[#A3A3A3]"
                            >
                              {cert}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Achievements */}
                      <div>
                        <p className="text-sm text-[#FF6A00] font-semibold mb-2">KEY ACHIEVEMENTS</p>
                        <ul className="space-y-2">
                          {coach.achievements.map((achievement, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <div className="w-1.5 h-1.5 bg-[#FF6A00] rounded-full mt-2 flex-shrink-0" />
                              <span className="text-sm text-[#A3A3A3]">{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Coaching Philosophy */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-[#0A0A0A] to-transparent">
        <div className="container mx-auto px-6">
          <SectionHeading
            subtitle="Our Approach"
            title="Coaching Philosophy"
            className="mb-16"
          />

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Personalized Attention',
                description: 'Every client is unique. We assess your goals, limitations, and lifestyle to create a customized training approach.',
              },
              {
                title: 'Science-Based Methods',
                description: 'Our programming is rooted in exercise science, updated regularly with the latest research and best practices.',
              },
              {
                title: 'Long-Term Success',
                description: 'We focus on sustainable habits and progressive development, not quick fixes or extreme measures.',
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <Card className="p-8 h-full text-center">
                  <div className="w-16 h-16 bg-[#FF6A00]/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <div className="text-3xl font-bold text-[#FF6A00]">{index + 1}</div>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
                  <p className="text-[#A3A3A3] leading-relaxed">{item.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-6">
          <Card className="relative overflow-hidden p-12 md:p-20 text-center" gradient>
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#FF6A00] rounded-full blur-[150px] opacity-20" />
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Train with the Best
              </h2>
              <p className="text-xl text-[#A3A3A3] mb-10 max-w-2xl mx-auto">
                Book a trial session and experience personalized coaching firsthand.
              </p>
              <Button to="/book-trial" size="lg">
                Book a Session
                <ArrowRight size={20} />
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
