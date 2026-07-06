import { motion } from 'framer-motion';
import { ArrowRight, Dumbbell, Zap, User, Heart, Activity, Flame } from 'lucide-react';
import PageHero from '../components/PageHero';
import Card from '../components/Card';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';

const programs = [
  {
    title: 'Strength Training',
    icon: Dumbbell,
    description: 'Build lean muscle mass and increase overall strength with our progressive resistance training programs.',
    duration: '60 min',
    level: 'All Levels',
    benefits: ['Muscle Growth', 'Increased Strength', 'Better Posture', 'Bone Density'],
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070',
  },
  {
    title: 'HIIT',
    icon: Zap,
    description: 'High-intensity interval training designed to maximize calorie burn and boost cardiovascular fitness.',
    duration: '45 min',
    level: 'Intermediate',
    benefits: ['Fat Loss', 'Cardio Health', 'Time Efficient', 'Metabolic Boost'],
    image: 'https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?q=80&w=2025',
  },
  {
    title: 'Personal Training',
    icon: User,
    description: 'One-on-one coaching tailored specifically to your goals, fitness level, and schedule.',
    duration: 'Custom',
    level: 'All Levels',
    benefits: ['Personalized Plan', 'Accountability', 'Form Correction', 'Faster Results'],
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070',
  },
  {
    title: 'Yoga & Mobility',
    icon: Heart,
    description: 'Improve flexibility, reduce stress, and enhance recovery with our expert-led yoga sessions.',
    duration: '60 min',
    level: 'Beginner',
    benefits: ['Flexibility', 'Stress Relief', 'Mind-Body', 'Recovery'],
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2020',
  },
  {
    title: 'Functional Fitness',
    icon: Activity,
    description: 'Real-world movement patterns that improve daily performance and prevent injuries.',
    duration: '50 min',
    level: 'All Levels',
    benefits: ['Movement Quality', 'Injury Prevention', 'Athletic Performance', 'Core Strength'],
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070',
  },
  {
    title: 'Metabolic Conditioning',
    icon: Flame,
    description: 'Intense workouts combining strength and cardio to transform your body composition.',
    duration: '45 min',
    level: 'Advanced',
    benefits: ['Body Recomposition', 'Endurance', 'Power', 'Work Capacity'],
    image: 'https://images.unsplash.com/photo-1549576490-b0b4831ef60a?q=80&w=2070',
  },
];

const faqs = [
  {
    question: 'How do I choose the right program?',
    answer: 'Our coaches will assess your fitness level, goals, and preferences during your trial session to recommend the best program for you.',
  },
  {
    question: 'Can I switch between programs?',
    answer: 'Absolutely! Your membership gives you access to all programs, and we encourage variety in your training.',
  },
  {
    question: 'Are programs suitable for beginners?',
    answer: 'Yes, most programs are scalable to all fitness levels. Our coaches modify exercises to match your current ability.',
  },
  {
    question: 'How many times per week should I train?',
    answer: 'We recommend 3-5 sessions per week for optimal results, depending on your goals and recovery capacity.',
  },
];

export default function Programs() {
  return (
    <div className="min-h-screen pt-32">
      <PageHero
        subtitle="Training Programs"
        title="Transform Your Fitness"
        description="Choose from our expertly designed programs tailored to every goal and fitness level."
        image="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070"
      />

      {/* Programs Grid */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-8">
            {programs.map((program, index) => (
              <Card key={index} className="overflow-hidden">
                <div className="grid md:grid-cols-5 gap-6">
                  <div className="md:col-span-2 relative h-64 md:h-auto">
                    <img
                      src={program.image}
                      alt={program.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] to-transparent opacity-50" />
                  </div>
                  <div className="md:col-span-3 p-6 md:p-8">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-[#FF6A00]/10 rounded-xl flex items-center justify-center">
                        <program.icon className="w-6 h-6 text-[#FF6A00]" />
                      </div>
                      <h3 className="text-2xl md:text-3xl font-bold text-white">{program.title}</h3>
                    </div>
                    
                    <p className="text-[#A3A3A3] mb-6 leading-relaxed">
                      {program.description}
                    </p>

                    <div className="flex gap-4 mb-6">
                      <div className="px-4 py-2 bg-white/5 rounded-lg">
                        <p className="text-xs text-[#A3A3A3]">Duration</p>
                        <p className="text-white font-semibold">{program.duration}</p>
                      </div>
                      <div className="px-4 py-2 bg-white/5 rounded-lg">
                        <p className="text-xs text-[#A3A3A3]">Level</p>
                        <p className="text-white font-semibold">{program.level}</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <p className="text-sm text-[#FF6A00] font-semibold">KEY BENEFITS</p>
                      <div className="grid grid-cols-2 gap-2">
                        {program.benefits.map((benefit, i) => (
                          <div key={i} className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 bg-[#FF6A00] rounded-full" />
                            <span className="text-sm text-[#A3A3A3]">{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Train Here */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-[#0A0A0A] to-transparent">
        <div className="container mx-auto px-6">
          <SectionHeading
            subtitle="Why Elevation Club"
            title="The Complete Training Experience"
            className="mb-16"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: 'Expert Coaches',
                description: 'Certified professionals with years of experience guiding your every rep.',
              },
              {
                title: 'Small Groups',
                description: 'Maximum 12 people per class ensures personalized attention.',
              },
              {
                title: 'Premium Equipment',
                description: 'State-of-the-art gear from top brands for optimal performance.',
              },
              {
                title: 'Progress Tracking',
                description: 'Data-driven insights to monitor and celebrate your achievements.',
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <Card className="p-8 h-full">
                  <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-[#A3A3A3] leading-relaxed">{item.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-6">
          <SectionHeading
            subtitle="FAQ"
            title="Common Questions"
            className="mb-16"
          />

          <div className="max-w-3xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <Card key={index} className="p-8">
                <h3 className="text-xl font-bold text-white mb-3">{faq.question}</h3>
                <p className="text-[#A3A3A3] leading-relaxed">{faq.answer}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-6">
          <Card className="relative overflow-hidden p-12 md:p-20 text-center" gradient>
            <div className="absolute top-0 left-0 w-96 h-96 bg-[#FF6A00] rounded-full blur-[150px] opacity-20" />
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Start Training Today
              </h2>
              <p className="text-xl text-[#A3A3A3] mb-10 max-w-2xl mx-auto">
                Experience our programs firsthand with a complimentary trial session.
              </p>
              <Button to="/book-trial" size="lg">
                Book Free Trial
                <ArrowRight size={20} />
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
