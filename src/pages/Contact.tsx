import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import PageHero from '../components/PageHero';
import Card from '../components/Card';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';

export default function Contact() {
  return (
    <div className="min-h-screen pt-32">
      <PageHero
        subtitle="Contact Us"
        title="Get in Touch"
        description="We'd love to hear from you. Reach out with any questions or to schedule a visit."
        image="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070"
      />

      {/* Contact Info & Form */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <SectionHeading
                subtitle="Let's Connect"
                title="Visit or Reach Out"
                centered={false}
                className="mb-8"
              />

              <p className="text-[#A3A3A3] text-lg leading-relaxed mb-12">
                Whether you're ready to start your fitness journey or have questions about our programs, we're here to help. Stop by for a tour or send us a message.
              </p>

              <div className="space-y-6">
                {[
                  {
                    icon: MapPin,
                    title: 'Location',
                    content: '123 Fitness Street, Downtown',
                    content2: 'New York, NY 10001',
                  },
                  {
                    icon: Phone,
                    title: 'Phone',
                    content: '(555) 123-4567',
                    content2: 'Mon-Fri 6am-10pm',
                  },
                  {
                    icon: Mail,
                    title: 'Email',
                    content: 'hello@elevationclub.com',
                    content2: 'We reply within 24 hours',
                  },
                  {
                    icon: Clock,
                    title: 'Hours',
                    content: 'Mon-Fri: 5am - 11pm',
                    content2: 'Sat-Sun: 6am - 9pm',
                  },
                ].map((item, index) => (
                  <Card key={index} className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-[#FF6A00]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-6 h-6 text-[#FF6A00]" />
                      </div>
                      <div>
                        <h3 className="text-white font-bold mb-1">{item.title}</h3>
                        <p className="text-[#A3A3A3]">{item.content}</p>
                        <p className="text-[#A3A3A3] text-sm">{item.content2}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              {/* Social Links */}
              <div className="mt-12">
                <h3 className="text-white font-bold mb-4">Follow Us</h3>
                <div className="flex gap-4">
                  {[
                    { name: 'Instagram', url: 'https://instagram.com' },
                    { name: 'Facebook', url: 'https://facebook.com' },
                    { name: 'Twitter', url: 'https://twitter.com' },
                    { name: 'YouTube', url: 'https://youtube.com' },
                  ].map((social, index) => (
                    <a
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center hover:bg-[#FF6A00] transition-colors duration-300"
                    >
                      <span className="sr-only">{social.name}</span>
                      <div className="w-5 h-5 bg-white rounded-sm" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Card className="p-8 md:p-10" gradient>
                <h3 className="text-2xl font-bold text-white mb-6">Send us a Message</h3>
                
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-semibold text-white mb-2">
                        First Name
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-[#A3A3A3] focus:outline-none focus:border-[#FF6A00] transition-colors"
                        placeholder="John"
                      />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-semibold text-white mb-2">
                        Last Name
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-[#A3A3A3] focus:outline-none focus:border-[#FF6A00] transition-colors"
                        placeholder="Doe"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-white mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-[#A3A3A3] focus:outline-none focus:border-[#FF6A00] transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-white mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-[#A3A3A3] focus:outline-none focus:border-[#FF6A00] transition-colors"
                      placeholder="(555) 123-4567"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-semibold text-white mb-2">
                      Subject
                    </label>
                    <select
                      id="subject"
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#FF6A00] transition-colors"
                    >
                      <option value="">Select a topic</option>
                      <option value="membership">Membership Inquiry</option>
                      <option value="programs">Program Information</option>
                      <option value="tour">Schedule a Tour</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-white mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-[#A3A3A3] focus:outline-none focus:border-[#FF6A00] transition-colors resize-none"
                      placeholder="Tell us how we can help..."
                    />
                  </div>

                  <Button type="submit" fullWidth size="lg">
                    Send Message
                  </Button>
                </form>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-[#0A0A0A] to-transparent">
        <div className="container mx-auto px-6">
          <SectionHeading
            subtitle="Find Us"
            title="Our Location"
            className="mb-12"
          />

          <Card className="overflow-hidden p-0 h-[500px]">
            <div className="w-full h-full bg-gradient-to-br from-[#1A1A1A] to-[#0A0A0A] flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-16 h-16 text-[#FF6A00] mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">Downtown Location</h3>
                <p className="text-[#A3A3A3] mb-4">123 Fitness Street, New York, NY 10001</p>
                <Button 
                  href="https://maps.google.com" 
                  variant="outline"
                >
                  Get Directions
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-6">
          <SectionHeading
            subtitle="FAQ"
            title="Quick Answers"
            className="mb-12"
          />

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[
              {
                question: 'Do I need to book classes in advance?',
                answer: 'We recommend booking popular time slots in advance through our member app, though walk-ins are always welcome based on availability.',
              },
              {
                question: 'Is parking available?',
                answer: 'Yes, we offer complimentary parking for all members in our dedicated lot. Visitor parking is also available.',
              },
              {
                question: 'Can I bring a guest?',
                answer: 'Performance and Elite members receive monthly guest passes. Starter members can purchase day passes for guests.',
              },
              {
                question: 'What should I bring to my first visit?',
                answer: 'Just bring comfortable workout clothes and athletic shoes. We provide towels, water bottles, and all necessary equipment.',
              },
            ].map((faq, index) => (
              <Card key={index} className="p-6">
                <h3 className="text-lg font-bold text-white mb-3">{faq.question}</h3>
                <p className="text-[#A3A3A3] leading-relaxed">{faq.answer}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
