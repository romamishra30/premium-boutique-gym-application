import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';
import PageHero from '../components/PageHero';
import Card from '../components/Card';
import Button from '../components/Button';

export default function BookTrial() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen pt-32">
      <PageHero
        subtitle="Book Your Trial"
        title="Start Your Journey"
        description="Experience Elevation Club firsthand with a complimentary trial session. No strings attached."
        image="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070"
      />

      <section className="py-20 md:py-32">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                >
                  <Card className="p-8 md:p-12" gradient>
                    {/* Benefits */}
                    <div className="mb-12">
                      <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center">
                        What to Expect
                      </h2>
                      <div className="grid md:grid-cols-3 gap-6">
                        {[
                          {
                            title: 'Facility Tour',
                            description: 'Explore our premium training spaces and amenities',
                          },
                          {
                            title: 'Fitness Assessment',
                            description: 'Quick evaluation of your current fitness level',
                          },
                          {
                            title: 'Trial Workout',
                            description: '45-minute session with one of our expert coaches',
                          },
                        ].map((item, index) => (
                          <div key={index} className="text-center">
                            <div className="w-16 h-16 bg-[#FF6A00]/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                              <div className="text-2xl font-bold text-[#FF6A00]">{index + 1}</div>
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                            <p className="text-[#A3A3A3] text-sm">{item.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="firstName" className="block text-sm font-semibold text-white mb-2">
                            First Name *
                          </label>
                          <input
                            type="text"
                            id="firstName"
                            required
                            className="w-full px-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-[#A3A3A3] focus:outline-none focus:border-[#FF6A00] transition-colors text-lg"
                            placeholder="John"
                          />
                        </div>
                        <div>
                          <label htmlFor="lastName" className="block text-sm font-semibold text-white mb-2">
                            Last Name *
                          </label>
                          <input
                            type="text"
                            id="lastName"
                            required
                            className="w-full px-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-[#A3A3A3] focus:outline-none focus:border-[#FF6A00] transition-colors text-lg"
                            placeholder="Doe"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-sm font-semibold text-white mb-2">
                          Email *
                        </label>
                        <input
                          type="email"
                          id="email"
                          required
                          className="w-full px-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-[#A3A3A3] focus:outline-none focus:border-[#FF6A00] transition-colors text-lg"
                          placeholder="john@example.com"
                        />
                      </div>

                      <div>
                        <label htmlFor="phone" className="block text-sm font-semibold text-white mb-2">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          required
                          className="w-full px-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-[#A3A3A3] focus:outline-none focus:border-[#FF6A00] transition-colors text-lg"
                          placeholder="(555) 123-4567"
                        />
                      </div>

                      <div>
                        <label htmlFor="goal" className="block text-sm font-semibold text-white mb-2">
                          Primary Fitness Goal *
                        </label>
                        <select
                          id="goal"
                          required
                          className="w-full px-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#FF6A00] transition-colors text-lg"
                        >
                          <option value="">Select your goal</option>
                          <option value="strength">Build Strength</option>
                          <option value="weight-loss">Lose Weight</option>
                          <option value="muscle">Gain Muscle</option>
                          <option value="fitness">Improve Fitness</option>
                          <option value="sports">Athletic Performance</option>
                          <option value="wellness">General Wellness</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="experience" className="block text-sm font-semibold text-white mb-2">
                          Fitness Experience
                        </label>
                        <select
                          id="experience"
                          className="w-full px-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#FF6A00] transition-colors text-lg"
                        >
                          <option value="">Select your level</option>
                          <option value="beginner">Beginner (New to fitness)</option>
                          <option value="intermediate">Intermediate (1-3 years)</option>
                          <option value="advanced">Advanced (3+ years)</option>
                          <option value="athlete">Competitive Athlete</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="preferredTime" className="block text-sm font-semibold text-white mb-2">
                          Preferred Time *
                        </label>
                        <select
                          id="preferredTime"
                          required
                          className="w-full px-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#FF6A00] transition-colors text-lg"
                        >
                          <option value="">Select preferred time</option>
                          <option value="morning">Morning (6am - 10am)</option>
                          <option value="midday">Midday (10am - 2pm)</option>
                          <option value="afternoon">Afternoon (2pm - 6pm)</option>
                          <option value="evening">Evening (6pm - 10pm)</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="preferredDay" className="block text-sm font-semibold text-white mb-2">
                          Preferred Day
                        </label>
                        <select
                          id="preferredDay"
                          className="w-full px-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#FF6A00] transition-colors text-lg"
                        >
                          <option value="">Any day works</option>
                          <option value="weekday">Weekday</option>
                          <option value="weekend">Weekend</option>
                          <option value="monday">Monday</option>
                          <option value="tuesday">Tuesday</option>
                          <option value="wednesday">Wednesday</option>
                          <option value="thursday">Thursday</option>
                          <option value="friday">Friday</option>
                          <option value="saturday">Saturday</option>
                          <option value="sunday">Sunday</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="message" className="block text-sm font-semibold text-white mb-2">
                          Additional Notes (Optional)
                        </label>
                        <textarea
                          id="message"
                          rows={4}
                          className="w-full px-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-[#A3A3A3] focus:outline-none focus:border-[#FF6A00] transition-colors resize-none text-lg"
                          placeholder="Any injuries, specific interests, or questions?"
                        />
                      </div>

                      <div className="bg-white/5 rounded-xl p-6">
                        <label className="flex items-start gap-3 cursor-pointer">
                          <input
                            type="checkbox"
                            required
                            className="w-5 h-5 mt-0.5 accent-[#FF6A00]"
                          />
                          <span className="text-[#A3A3A3] text-sm leading-relaxed">
                            I agree to receive communications from Elevation Club regarding my trial session and membership options. I understand this is a complimentary session with no obligation to join.
                          </span>
                        </label>
                      </div>

                      <Button type="submit" fullWidth size="lg">
                        Book My Free Trial
                      </Button>

                      <p className="text-center text-[#A3A3A3] text-sm">
                        We'll contact you within 24 hours to confirm your session
                      </p>
                    </form>
                  </Card>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <Card className="p-12 md:p-20 text-center" gradient>
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                      className="w-24 h-24 bg-[#FF6A00] rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_60px_rgba(255,106,0,0.5)]"
                    >
                      <Check className="w-12 h-12 text-white" />
                    </motion.div>

                    <motion.h2
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                      className="text-4xl md:text-5xl font-bold text-white mb-6"
                    >
                      You're All Set!
                    </motion.h2>

                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                      className="text-xl text-[#A3A3A3] mb-8 max-w-2xl mx-auto leading-relaxed"
                    >
                      Thank you for choosing Elevation Club! We'll contact you within 24 hours to schedule your complimentary trial session.
                    </motion.p>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 }}
                      className="bg-white/5 rounded-2xl p-8 mb-8 max-w-2xl mx-auto"
                    >
                      <h3 className="text-white font-bold mb-4">What Happens Next?</h3>
                      <ul className="text-left space-y-3 text-[#A3A3A3]">
                        <li className="flex items-start gap-3">
                          <div className="w-6 h-6 bg-[#FF6A00]/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                            <div className="w-2 h-2 bg-[#FF6A00] rounded-full" />
                          </div>
                          <span>A member of our team will call or email you to confirm your session details</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <div className="w-6 h-6 bg-[#FF6A00]/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                            <div className="w-2 h-2 bg-[#FF6A00] rounded-full" />
                          </div>
                          <span>We'll schedule a time that works best for your preferred availability</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <div className="w-6 h-6 bg-[#FF6A00]/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                            <div className="w-2 h-2 bg-[#FF6A00] rounded-full" />
                          </div>
                          <span>On your session day, arrive 15 minutes early for a quick facility tour</span>
                        </li>
                      </ul>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.8 }}
                      className="flex flex-col sm:flex-row gap-4 justify-center"
                    >
                      <Button to="/" variant="outline" size="lg">
                        Back to Home
                      </Button>
                      <Button to="/programs" size="lg">
                        Explore Programs
                      </Button>
                    </motion.div>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Why Trial */}
      {!submitted && (
        <section className="py-20 md:py-32 bg-gradient-to-b from-[#0A0A0A] to-transparent">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  Why Start with a Trial?
                </h2>
                <p className="text-[#A3A3A3] text-lg">
                  Experience our coaching, community, and facilities before making any commitment
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                {[
                  {
                    title: 'No Pressure',
                    description: 'Explore at your own pace with zero obligation to join',
                  },
                  {
                    title: 'Meet Coaches',
                    description: 'Get to know our expert team and training philosophy',
                  },
                  {
                    title: 'Feel the Energy',
                    description: 'Experience the supportive community and premium atmosphere',
                  },
                ].map((item, index) => (
                  <Card key={index} className="p-8 text-center">
                    <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                    <p className="text-[#A3A3A3]">{item.description}</p>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
