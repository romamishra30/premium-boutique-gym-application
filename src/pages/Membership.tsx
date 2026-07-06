import { motion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';
import PageHero from '../components/PageHero';
import Card from '../components/Card';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';

const plans = [
  {
    name: 'Starter',
    price: '89',
    period: 'month',
    description: 'Perfect for those beginning their fitness journey',
    features: [
      '4 Training Sessions per Week',
      'Access to Group Classes',
      'Locker & Shower Access',
      'Member App Access',
      'Community Events',
    ],
    notIncluded: [
      'Personal Training',
      'Nutrition Coaching',
      'Recovery Zone Access',
    ],
  },
  {
    name: 'Performance',
    price: '159',
    period: 'month',
    description: 'Our most popular plan for serious fitness enthusiasts',
    featured: true,
    features: [
      'Unlimited Training Sessions',
      'All Group Classes',
      '2 Personal Training Sessions/Month',
      'Personalized Nutrition Plan',
      'Recovery Zone Access',
      'Priority Class Booking',
      'Guest Pass (2/month)',
      'Member App Access',
    ],
    notIncluded: [],
  },
  {
    name: 'Elite',
    price: '299',
    period: 'month',
    description: 'Ultimate premium experience with 1-on-1 coaching',
    features: [
      'Everything in Performance',
      'Weekly 1-on-1 Coaching',
      'Custom Training Programming',
      'Advanced Body Composition Analysis',
      'Supplement Guidance',
      'Private Locker',
      'Unlimited Guest Passes',
      '24/7 Facility Access',
    ],
    notIncluded: [],
  },
];

const benefits = [
  'No Long-Term Contracts',
  'Cancel Anytime',
  'Free Equipment Rental',
  'Towel Service',
  'WiFi Throughout Facility',
  'Parking Included',
  'Family & Corporate Discounts Available',
  'Student Rates',
];

const faqs = [
  {
    question: 'Is there a signup fee?',
    answer: 'No signup or enrollment fees. Your first month starts when you join.',
  },
  {
    question: 'Can I freeze my membership?',
    answer: 'Yes, you can freeze your membership for up to 3 months per year for personal reasons or travel.',
  },
  {
    question: 'Do you offer family plans?',
    answer: 'Yes! Families of 2+ members receive a 15% discount on all memberships.',
  },
  {
    question: 'What if I want to upgrade my plan?',
    answer: 'You can upgrade anytime. The difference is prorated and applied to your next billing cycle.',
  },
  {
    question: 'Are personal training sessions included?',
    answer: 'Performance includes 2 PT sessions/month, and Elite includes weekly 1-on-1 coaching. Starter members can purchase sessions separately.',
  },
  {
    question: 'What are your cancellation terms?',
    answer: 'No contracts required. Cancel anytime with 30 days notice.',
  },
];

export default function Membership() {
  return (
    <div className="min-h-screen pt-32">
      <PageHero
        subtitle="Membership Plans"
        title="Invest in Yourself"
        description="Flexible plans designed to fit your lifestyle and fitness goals."
        image="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070"
      />

      {/* Pricing Cards */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <Card 
                  className={`p-8 h-full flex flex-col relative ${
                    plan.featured ? 'border-[#FF6A00] lg:scale-105' : ''
                  }`}
                >
                  {plan.featured && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#FF6A00] text-white px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wide shadow-lg">
                      Most Popular
                    </div>
                  )}
                  
                  <div className="mb-8">
                    <h3 className="text-3xl font-bold text-white mb-2">{plan.name}</h3>
                    <p className="text-[#A3A3A3] text-sm mb-6">{plan.description}</p>
                    
                    <div className="flex items-end gap-2 mb-2">
                      <span className="text-5xl md:text-6xl font-bold text-white">${plan.price}</span>
                      <span className="text-[#A3A3A3] text-lg mb-2">/{plan.period}</span>
                    </div>
                  </div>

                  <ul className="space-y-4 mb-8 flex-grow">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-[#FF6A00] flex-shrink-0 mt-0.5" />
                        <span className="text-white">{feature}</span>
                      </li>
                    ))}
                    {plan.notIncluded.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3 opacity-40">
                        <div className="w-5 h-5 flex-shrink-0 mt-0.5">
                          <div className="w-full h-0.5 bg-[#A3A3A3] mt-2" />
                        </div>
                        <span className="text-[#A3A3A3] line-through">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button 
                    to="/book-trial" 
                    variant={plan.featured ? 'primary' : 'outline'}
                    fullWidth
                    size="lg"
                  >
                    Get Started
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-[#0A0A0A] to-transparent">
        <div className="container mx-auto px-6">
          <SectionHeading
            subtitle="Compare Plans"
            title="Find Your Perfect Fit"
            className="mb-16"
          />

          <Card className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left p-6 text-white font-bold">Features</th>
                  {plans.map((plan, index) => (
                    <th key={index} className="p-6 text-center">
                      <div className="text-white font-bold text-lg">{plan.name}</div>
                      <div className="text-[#FF6A00] text-sm">${plan.price}/mo</div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: 'Training Sessions', values: ['4/week', 'Unlimited', 'Unlimited'] },
                  { feature: 'Group Classes', values: ['✓', '✓', '✓'] },
                  { feature: 'Personal Training', values: ['—', '2/month', 'Weekly'] },
                  { feature: 'Nutrition Plan', values: ['—', '✓', '✓'] },
                  { feature: 'Recovery Zone', values: ['—', '✓', '✓'] },
                  { feature: 'Guest Passes', values: ['—', '2/month', 'Unlimited'] },
                  { feature: '24/7 Access', values: ['—', '—', '✓'] },
                  { feature: 'Body Composition', values: ['—', '—', '✓'] },
                ].map((row, index) => (
                  <tr key={index} className="border-b border-white/5">
                    <td className="p-6 text-[#A3A3A3]">{row.feature}</td>
                    {row.values.map((value, i) => (
                      <td key={i} className="p-6 text-center text-white">
                        {value === '✓' ? (
                          <Check className="w-5 h-5 text-[#FF6A00] mx-auto" />
                        ) : value === '—' ? (
                          <span className="text-[#A3A3A3]">—</span>
                        ) : (
                          value
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-6">
          <SectionHeading
            subtitle="Member Benefits"
            title="Everything You Need"
            className="mb-16"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.3 }}
              >
                <Card className="p-6 text-center">
                  <Check className="w-8 h-8 text-[#FF6A00] mx-auto mb-3" />
                  <p className="text-white font-semibold">{benefit}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-[#0A0A0A] to-transparent">
        <div className="container mx-auto px-6">
          <SectionHeading
            subtitle="FAQ"
            title="Questions About Membership?"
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
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#FF6A00] rounded-full blur-[150px] opacity-20" />
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Try Before You Commit
              </h2>
              <p className="text-xl text-[#A3A3A3] mb-10 max-w-2xl mx-auto">
                Experience Elevation Club with a complimentary trial session. No obligation.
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
