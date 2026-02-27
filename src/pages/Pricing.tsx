import React from 'react';
import { Music, Check, X, Star, ArrowRight, Sparkles, Zap, Shield, Crown } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Pricing() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  const plans = [
    {
      name: 'Starter',
      price: 8999,
      yearlyPrice: 89999,
      description: 'Perfect for emerging artists',
      features: [
        'Up to 5 releases per year',
        'Distribution to 50+ stores',
        'Keep 90% of royalties',
        'Basic analytics',
        'Email support',
        'Standard delivery (2-3 weeks)'
      ],
      notIncluded: [
        'YouTube Content ID',
        'Advanced analytics',
        'Priority support',
        'Custom release dates'
      ],
      popular: false,
      color: 'gray'
    },
    {
      name: 'Professional',
      price: 17999,
      yearlyPrice: 179999,
      description: 'Most popular for serious artists',
      features: [
        'Unlimited releases',
        'Distribution to 150+ stores',
        'Keep 95% of royalties',
        'Advanced analytics dashboard',
        'YouTube Content ID included',
        'Priority email support',
        'Fast delivery (1-2 weeks)',
        'Custom release dates',
        'Spotify for Artists verification'
      ],
      notIncluded: [
        'Phone support',
        'Dedicated account manager',
        'White-label releases'
      ],
      popular: true,
      color: 'purple'
    },
    {
      name: 'Label',
      price: 39999,
      yearlyPrice: 399999,
      description: 'For labels and multiple artists',
      features: [
        'Everything in Professional',
        'Up to 10 artists',
        'Dedicated account manager',
        'Phone & email support',
        'White-label releases',
        'Custom contracts',
        'API access',
        'Priority delivery (3-5 days)',
        'Advanced revenue splitting',
        'Monthly royalty statements'
      ],
      notIncluded: [],
      popular: false,
      color: 'gold'
    }
  ];

  const faqs = [
    {
      question: 'How long does it take for my music to go live?',
      answer: 'Starter plans take 2-3 weeks, Professional plans take 1-2 weeks, and Label plans get priority delivery in 3-5 days.'
    },
    {
      question: 'Can I switch plans anytime?',
      answer: 'Yes! You can upgrade or downgrade your plan at any time. Changes will be prorated and reflected in your next billing cycle.'
    },
    {
      question: 'What stores do you distribute to?',
      answer: 'We distribute to all major platforms including Spotify, Apple Music, Amazon Music, YouTube Music, TikTok, Instagram, and 140+ more stores worldwide.'
    },
    {
      question: 'Do I keep my rights?',
      answer: 'Absolutely! You keep 100% of your rights and ownership. We only take a small commission to cover distribution costs.'
    },
    {
      question: 'Is there a free trial?',
      answer: 'Yes! All new users get a 14-day free trial on the Professional plan to test our platform.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 overflow-hidden relative">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50">
        <motion.div
          className="absolute top-20 left-10 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-80 h-80 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
          animate={{
            x: [0, -100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white"
      >
        <div className="max-w-7xl mx-auto px-4 py-16 text-center">
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="inline-flex items-center space-x-2 mb-6"
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            >
              <Music className="w-10 h-10 text-purple-300" />
            </motion.div>
            <span className="text-3xl font-bold">SonicDistro</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            <motion.span
              animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
              transition={{ duration: 6, repeat: Infinity }}
              className="inline-block bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent bg-[length:200%_100%]"
            >
              Choose Your Distribution Plan
            </motion.span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xl text-purple-100 max-w-2xl mx-auto"
          >
            Start distributing your music worldwide. No hidden fees, transparent pricing, and you keep most of your royalties.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-8 inline-flex items-center bg-purple-800/50 backdrop-blur-sm rounded-full px-6 py-3 border border-purple-400/30"
          >
            <Star className="w-5 h-5 text-yellow-400 mr-2" />
            <span className="text-sm font-semibold">14-day free trial on all plans</span>
            <Sparkles className="w-4 h-4 text-yellow-400 ml-2" />
          </motion.div>
        </div>
      </motion.div>

      {/* Pricing Cards */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="relative z-10 max-w-7xl mx-auto px-4 py-16"
      >
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.05,
                boxShadow: '0 25px 50px rgba(0,0,0,0.15)'
              }}
              className={`relative bg-white rounded-2xl shadow-lg overflow-hidden transform transition-all duration-300 ${
                plan.popular ? 'ring-2 ring-purple-600' : ''
              }`}
            >
              {plan.popular && (
                <motion.div 
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="absolute top-0 right-0 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-1 rounded-bl-lg z-10"
                >
                  <div className="flex items-center space-x-1">
                    <Crown className="w-4 h-4" />
                    <span className="text-sm font-semibold">Most Popular</span>
                  </div>
                </motion.div>
              )}
              
              <div className={`p-8 ${plan.popular ? 'bg-purple-50' : ''}`}>
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 mb-4">{plan.description}</p>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-gray-900">₦{plan.price.toLocaleString()}</span>
                    <span className="text-gray-600">/month</span>
                  </div>
                  <div className="text-sm text-gray-500">
                    Billed annually at ₦{plan.yearlyPrice.toLocaleString()}
                    <span className="text-green-600 font-semibold ml-1">
                      (Save ₦{(plan.price * 12 - plan.yearlyPrice).toLocaleString()})
                    </span>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 shadow-lg hover:shadow-xl'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  {plan.popular ? 'Start Free Trial' : 'Get Started'}
                  <ArrowRight className="inline-block w-4 h-4 ml-2" />
                </motion.button>

                <div className="mt-8 space-y-4">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start">
                      <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                  {plan.notIncluded.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start opacity-50">
                      <X className="w-5 h-5 text-gray-400 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-500">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Feature Comparison */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 bg-white rounded-2xl shadow-lg p-8"
        >
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center mb-8"
          >
            Feature <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">Comparison</span>
          </motion.h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4">Feature</th>
                  <th className="text-center py-3 px-4">Starter</th>
                  <th className="text-center py-3 px-4">Professional</th>
                  <th className="text-center py-3 px-4">Label</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="py-3 px-4">Monthly Releases</td>
                  <td className="text-center py-3 px-4">Up to 5</td>
                  <td className="text-center py-3 px-4 font-semibold text-purple-600">Unlimited</td>
                  <td className="text-center py-3 px-4 font-semibold text-purple-600">Unlimited</td>
                </tr>
                <tr className="border-b">
                  <td className="py-3 px-4">Royalty Split</td>
                  <td className="text-center py-3 px-4">90% to you</td>
                  <td className="text-center py-3 px-4 font-semibold text-green-600">95% to you</td>
                  <td className="text-center py-3 px-4 font-semibold text-green-600">95% to you</td>
                </tr>
                <tr className="border-b">
                  <td className="py-3 px-4">Store Count</td>
                  <td className="text-center py-3 px-4">50+</td>
                  <td className="text-center py-3 px-4">150+</td>
                  <td className="text-center py-3 px-4">150+</td>
                </tr>
                <tr className="border-b">
                  <td className="py-3 px-4">YouTube Content ID</td>
                  <td className="text-center py-3 px-4">
                    <X className="w-5 h-5 text-gray-400 mx-auto" />
                  </td>
                  <td className="text-center py-3 px-4">
                    <Check className="w-5 h-5 text-green-500 mx-auto" />
                  </td>
                  <td className="text-center py-3 px-4">
                    <Check className="w-5 h-5 text-green-500 mx-auto" />
                  </td>
                </tr>
                <tr className="border-b">
                  <td className="py-3 px-4">Support</td>
                  <td className="text-center py-3 px-4">Email</td>
                  <td className="text-center py-3 px-4 font-semibold">Priority Email</td>
                  <td className="text-center py-3 px-4 font-semibold">Phone + Email</td>
                </tr>
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* FAQ Section */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center mb-8"
          >
            Frequently Asked <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">Questions</span>
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02, boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
                className="bg-white rounded-lg shadow p-6 cursor-pointer"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 text-center text-white overflow-hidden relative"
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute inset-0 bg-gradient-to-r from-purple-700 to-pink-700 opacity-50"
          />
          <div className="relative z-10">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-3xl font-bold mb-4"
            >
              Ready to distribute your music?
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-xl mb-8 text-purple-100"
            >
              Join thousands of artists distributing their music worldwide with SonicDistro
            </motion.p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition shadow-lg"
              >
                Start Free Trial
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-purple-600 transition"
              >
                Contact Sales
              </motion.button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
