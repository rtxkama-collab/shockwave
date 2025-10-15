import { useState } from 'react';
import { Guitar, Zap, Music, Star, Clock, DollarSign, Users, CheckCircle, Mail, Phone, Heart, Award, Target } from 'lucide-react';

function App() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    try {
      const response = await fetch('https://formspree.io/f/xanpangk', {
        method: 'POST',
        body: new FormData(form),
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        setIsSubmitted(true);
        form.reset();
        setTimeout(() => setIsSubmitted(false), 5000);
      }
    } catch (error) {
      console.error('Form submission error:', error);
    }
  };

  const faqs = [
    {
      question: "Do I need my own guitar?",
      answer: "Yes, you'll need an electric guitar to practice. I can recommend beginner-friendly options that won't break the bank!"
    },
    {
      question: "How long are the lessons?",
      answer: "Each lesson is 30 minutes - the perfect length to stay focused, learn effectively, and fit into your busy schedule!"
    },
    {
      question: "What if I've never played before?",
      answer: "Perfect! Most of my students are complete beginners. We start from zero and build your skills step-by-step."
    },
    {
      question: "What style of music will I learn?",
      answer: "We'll cover rock, blues, pop, and whatever music excites you! The goal is to make learning fun and relevant to your interests."
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 py-20">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-pink-900/20"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(147,51,234,0.1),transparent_50%)]"></div>

        <div className="relative z-10 text-center max-w-5xl mx-auto">
          <div className="flex justify-center mb-8 animate-pulse">
            <div className="relative">
              <Zap className="w-20 h-20 text-purple-500 drop-shadow-[0_0_25px_rgba(168,85,247,0.8)]" />
              <Guitar className="w-20 h-20 text-purple-400 absolute top-0 left-0 animate-spin-slow drop-shadow-[0_0_25px_rgba(168,85,247,0.6)]" style={{ animationDuration: '8s' }} />
            </div>
          </div>

          <h1 className="text-7xl md:text-8xl font-black mb-6 tracking-tight">
            <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-purple-600 text-transparent bg-clip-text drop-shadow-[0_0_30px_rgba(168,85,247,0.8)]">
              SHOCKWAVE
            </span>
          </h1>
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-purple-300 drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]">
            Guitar Lessons
          </h2>

          <p className="text-xl md:text-2xl mb-12 text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Learn electric guitar from scratch with personalized 1-on-1 Zoom lessons.
            Beginner-friendly, affordable, and designed to get you playing fast.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a
              href="#book"
              className="group relative px-10 py-5 text-xl font-bold text-black bg-gradient-to-r from-purple-500 to-pink-500 rounded-full overflow-hidden transition-all duration-300 hover:scale-110 shadow-[0_0_40px_rgba(168,85,247,0.6)] hover:shadow-[0_0_60px_rgba(168,85,247,0.9)]"
            >
              <span className="relative z-10 flex items-center gap-2">
                <Zap className="w-6 h-6" />
                Book Your Lesson
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </a>

            <a
              href="#about"
              className="px-10 py-5 text-xl font-bold text-purple-400 border-2 border-purple-500 rounded-full hover:bg-purple-500/20 transition-all duration-300 hover:scale-105 shadow-[0_0_20px_rgba(168,85,247,0.3)]"
            >
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* Free Trial Banner */}
      <section className="py-16 px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 via-pink-900/30 to-purple-900/20"></div>

        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-3xl border-2 border-purple-400 p-12 shadow-[0_0_60px_rgba(168,85,247,0.6)] text-center">
            <div className="flex justify-center mb-6">
              <Star className="w-16 h-16 text-yellow-400 drop-shadow-[0_0_20px_rgba(250,204,21,0.8)]" />
            </div>
            <h2 className="text-4xl md:text-5xl font-black mb-4 bg-gradient-to-r from-purple-300 to-pink-300 text-transparent bg-clip-text">
              First Lesson FREE!
            </h2>
            <p className="text-xl md:text-2xl text-gray-300 mb-2">
              Try a 30-minute trial lesson with no commitment
            </p>
            <p className="text-lg text-purple-400">
              See if we're the right fit before you buy a package
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-purple-950/10 to-black"></div>

        <div className="relative z-10 max-w-6xl mx-auto">
          <h2 className="text-5xl font-black text-center mb-16 bg-gradient-to-r from-purple-400 to-pink-500 text-transparent bg-clip-text">
            Why Choose Shockwave?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Users,
                title: "Beginner-Friendly",
                description: "No experience? No problem! We start from the basics and build your skills step-by-step at your own pace."
              },
              {
                icon: DollarSign,
                title: "Affordable Pricing",
                description: "Quality guitar education shouldn't cost a fortune. Get professional instruction at prices that make sense."
              },
              {
                icon: Music,
                title: "1-on-1 Attention",
                description: "Personal Zoom lessons tailored to your goals, schedule, and favorite music styles. All ages welcome!"
              },
              {
                icon: Clock,
                title: "Flexible Schedule",
                description: "Book lessons that fit your life. Morning, evening, or weekend - we'll find a time that works for you."
              },
              {
                icon: Star,
                title: "Learn By Playing",
                description: "Skip the boring stuff. We focus on getting you playing actual songs you love as quickly as possible."
              },
              {
                icon: CheckCircle,
                title: "Proven Method",
                description: "A structured curriculum that's worked for countless students - from kids to adults, all starting from zero."
              }
            ].map((feature, index) => (
              <div
                key={index}
                className="group relative p-8 bg-gradient-to-br from-purple-900/20 to-pink-900/20 rounded-2xl border border-purple-500/30 hover:border-purple-400 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(168,85,247,0.4)]"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 to-pink-500/0 group-hover:from-purple-500/10 group-hover:to-pink-500/10 rounded-2xl transition-all duration-300"></div>

                <div className="relative z-10">
                  <feature.icon className="w-14 h-14 text-purple-400 mb-4 drop-shadow-[0_0_10px_rgba(168,85,247,0.6)]" />
                  <h3 className="text-2xl font-bold mb-3 text-purple-300">{feature.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Kamron Section */}
      <section id="about" className="py-20 px-4 relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(147,51,234,0.15),transparent_70%)]"></div>

        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 rounded-3xl border border-purple-500/40 p-12 shadow-[0_0_50px_rgba(168,85,247,0.3)]">
            <div className="flex justify-center mb-8">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-[0_0_40px_rgba(168,85,247,0.6)]">
                <Guitar className="w-16 h-16 text-white" />
              </div>
            </div>

            <h2 className="text-4xl font-black text-center mb-6 bg-gradient-to-r from-purple-400 to-pink-500 text-transparent bg-clip-text">
              Meet Your Teacher: Kamron
            </h2>

            <div className="space-y-4 text-lg text-gray-300 leading-relaxed">
              <p>
                Hey there! I'm Kamron, and I'm absolutely passionate about helping people discover the joy of playing electric guitar.
                Whether you're 8 or 80, I believe anyone can learn to play with the right guidance and encouragement.
              </p>
              <p>
                I've been teaching for years, and my favorite moment is always when a student plays their first full song.
                That look of pure excitement and accomplishment - that's why I do this!
              </p>
              <p>
                My teaching style is relaxed, supportive, and focused on what YOU want to learn.
                No stuffy classical lessons unless that's your thing. We'll work on the music you love, build your confidence,
                and most importantly - have fun while learning.
              </p>
              <p className="text-purple-400 font-semibold text-xl text-center mt-8">
                Let's make some noise together! 🎸⚡
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Genre Focus Section */}
      <section className="py-20 px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-purple-950/10 to-black"></div>

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <h2 className="text-5xl font-black mb-6 bg-gradient-to-r from-purple-400 to-pink-500 text-transparent bg-clip-text">
            Learn What YOU Want
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
            Every student is unique. We'll focus on the music and skills that excite you most.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Music, label: 'Rock' },
              { icon: Guitar, label: 'Blues' },
              { icon: Zap, label: 'Metal' },
              { icon: Heart, label: 'Pop' }
            ].map((genre, index) => (
              <div
                key={index}
                className="p-8 bg-gradient-to-br from-purple-900/30 to-pink-900/30 rounded-2xl border border-purple-500/40 hover:border-purple-400 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(168,85,247,0.4)]"
              >
                <genre.icon className="w-12 h-12 text-purple-400 mx-auto mb-4 drop-shadow-[0_0_15px_rgba(168,85,247,0.6)]" />
                <h3 className="text-2xl font-bold text-purple-300">{genre.label}</h3>
              </div>
            ))}
          </div>

          <p className="text-2xl text-purple-400 font-semibold mt-12">
            ...or anything else you want to master!
          </p>
        </div>
      </section>

      {/* What You'll Learn Timeline */}
      <section className="py-20 px-4 relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(147,51,234,0.15),transparent_70%)]"></div>

        <div className="relative z-10 max-w-4xl mx-auto">
          <h2 className="text-5xl font-black text-center mb-6 bg-gradient-to-r from-purple-400 to-pink-500 text-transparent bg-clip-text">
            Your Journey
          </h2>
          <p className="text-center text-xl text-gray-300 mb-16">
            Here's what you can expect as you progress
          </p>

          <div className="space-y-8">
            {[
              {
                icon: Target,
                period: 'Lesson 1-4',
                title: 'Getting Started',
                description: 'Learn how to hold the guitar, finger placement, and play your first chords. By week 2, you\'ll be strumming simple songs!'
              },
              {
                icon: Music,
                period: 'Week 2-4',
                title: 'Building Skills',
                description: 'Master chord transitions, basic rhythm patterns, and start playing recognizable songs from start to finish.'
              },
              {
                icon: Award,
                period: 'Month 2-3',
                title: 'Level Up',
                description: 'Dive into lead guitar basics, power chords, and more complex songs. Start developing your own style and sound.'
              },
              {
                icon: Star,
                period: 'Month 3+',
                title: 'Advanced Techniques',
                description: 'Learn solos, improvisation, advanced theory, and whatever specific techniques you want to master. The sky\'s the limit!'
              }
            ].map((stage, index) => (
              <div
                key={index}
                className="flex gap-6 items-start bg-gradient-to-br from-purple-900/20 to-pink-900/20 rounded-2xl border border-purple-500/30 p-8 hover:border-purple-400 transition-all duration-300 hover:shadow-[0_0_30px_rgba(168,85,247,0.3)]"
              >
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-[0_0_20px_rgba(168,85,247,0.6)]">
                    <stage.icon className="w-8 h-8 text-white" />
                  </div>
                </div>
                <div className="flex-grow">
                  <div className="text-sm text-purple-400 font-semibold mb-1">{stage.period}</div>
                  <h3 className="text-2xl font-bold text-purple-300 mb-2">{stage.title}</h3>
                  <p className="text-gray-400 text-lg leading-relaxed">{stage.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 relative">
        <div className="relative z-10 max-w-4xl mx-auto">
          <h2 className="text-5xl font-black text-center mb-16 bg-gradient-to-r from-purple-400 to-pink-500 text-transparent bg-clip-text">
            Frequently Asked Questions
          </h2>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-purple-900/20 to-pink-900/20 rounded-2xl border border-purple-500/30 p-8 hover:border-purple-400 transition-all duration-300 hover:shadow-[0_0_30px_rgba(168,85,247,0.3)]"
              >
                <h3 className="text-2xl font-bold text-purple-300 mb-3">{faq.question}</h3>
                <p className="text-gray-400 text-lg leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-purple-950/10 to-black"></div>

        <div className="relative z-10 max-w-6xl mx-auto">
          <h2 className="text-5xl font-black text-center mb-6 bg-gradient-to-r from-purple-400 to-pink-500 text-transparent bg-clip-text">
            What Students Say
          </h2>
          <p className="text-center text-xl text-gray-300 mb-16">
            Real feedback from real students
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Sarah M.',
                age: 'Age 14',
                text: 'Kamron makes learning guitar so fun! I went from never playing before to playing my favorite songs in just 2 months. Best teacher ever!',
                rating: 5
              },
              {
                name: 'Mike R.',
                age: 'Age 42',
                text: 'Always wanted to learn guitar but thought I was too old. Kamron proved me wrong! Patient, encouraging, and I\'m actually getting good at this!',
                rating: 5
              },
              {
                name: 'Emma L.',
                age: 'Age 19',
                text: 'Super affordable and flexible scheduling. Kamron focuses on what I want to learn, not some boring curriculum. Highly recommend!',
                rating: 5
              }
            ].map((testimonial, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 rounded-2xl border border-purple-500/40 p-8 hover:border-purple-400 transition-all duration-300 hover:shadow-[0_0_40px_rgba(168,85,247,0.4)]"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-300 text-lg leading-relaxed mb-6 italic">
                  "{testimonial.text}"
                </p>
                <div className="border-t border-purple-500/30 pt-4">
                  <p className="text-purple-300 font-bold">{testimonial.name}</p>
                  <p className="text-gray-500 text-sm">{testimonial.age}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-purple-950/10 to-black"></div>

        <div className="relative z-10 max-w-6xl mx-auto">
          <h2 className="text-5xl font-black text-center mb-6 bg-gradient-to-r from-purple-400 to-pink-500 text-transparent bg-clip-text">
            Pricing
          </h2>
          <p className="text-center text-xl text-gray-300 mb-4">
            Just $5 CAD per 30-minute lesson. Choose your package below.
          </p>
          <p className="text-center text-lg text-purple-400 mb-16">
            First lesson is FREE - try before you buy!
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              { lessons: 5, price: 25, popular: false },
              { lessons: 10, price: 50, popular: true },
              { lessons: 15, price: 75, popular: false }
            ].map((pkg, index) => (
              <div
                key={index}
                className={`relative p-8 bg-gradient-to-br from-purple-900/30 to-pink-900/30 rounded-3xl border transition-all duration-300 hover:scale-105 ${
                  pkg.popular
                    ? 'border-purple-400 shadow-[0_0_50px_rgba(168,85,247,0.5)]'
                    : 'border-purple-500/40 hover:border-purple-400 hover:shadow-[0_0_40px_rgba(168,85,247,0.4)]'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full text-sm font-bold text-black shadow-[0_0_20px_rgba(168,85,247,0.6)]">
                    MOST POPULAR
                  </div>
                )}

                <div className="text-center">
                  <div className="mb-6">
                    <div className="text-6xl font-black text-purple-300 mb-2">{pkg.lessons}</div>
                    <div className="text-xl text-gray-400">Lessons</div>
                  </div>

                  <div className="mb-8">
                    <div className="text-5xl font-black bg-gradient-to-r from-purple-400 to-pink-500 text-transparent bg-clip-text mb-2">
                      ${pkg.price}
                    </div>
                    <div className="text-gray-400">CAD Total</div>
                    <div className="text-sm text-purple-400 mt-2">($5 per lesson)</div>
                  </div>

                  <a
                    href="#book"
                    className={`block w-full py-4 text-lg font-bold rounded-xl transition-all duration-300 ${
                      pkg.popular
                        ? 'text-black bg-gradient-to-r from-purple-500 to-pink-500 hover:scale-105 shadow-[0_0_30px_rgba(168,85,247,0.6)] hover:shadow-[0_0_40px_rgba(168,85,247,0.8)]'
                        : 'text-purple-400 border-2 border-purple-500 hover:bg-purple-500/20'
                    }`}
                  >
                    Get Started
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <p className="text-gray-400 text-lg mb-4">
              Need a different number of lessons?
            </p>
            <a
              href="#book"
              className="inline-block px-8 py-3 text-purple-400 border border-purple-500 rounded-full hover:bg-purple-500/20 transition-all duration-300"
            >
              Contact Me for Custom Packages
            </a>
          </div>
        </div>
      </section>

      {/* Book a Lesson Section */}
      <section id="book" className="py-20 px-4 relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(147,51,234,0.2),transparent_70%)]"></div>

        <div className="relative z-10 max-w-2xl mx-auto">
          <div className="bg-gradient-to-br from-purple-900/40 to-pink-900/40 rounded-3xl border border-purple-500/50 p-12 shadow-[0_0_60px_rgba(168,85,247,0.4)]">
            <h2 className="text-5xl font-black text-center mb-6 bg-gradient-to-r from-purple-400 to-pink-500 text-transparent bg-clip-text">
              Ready to Rock?
            </h2>
            <p className="text-center text-xl text-gray-300 mb-10">
              Contact me to book your lessons!
            </p>

            {isSubmitted ? (
              <div className="text-center py-12">
                <CheckCircle className="w-20 h-20 text-green-400 mx-auto mb-6 animate-bounce" />
                <p className="text-2xl font-bold text-green-400">Message Sent!</p>
                <p className="text-gray-400 mt-2">I'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-purple-300 font-semibold mb-2 text-lg">Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    className="w-full px-6 py-4 bg-black/50 border border-purple-500/50 rounded-xl focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 text-white text-lg transition-all"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block text-purple-300 font-semibold mb-2 text-lg">Email</label>
                  <input
                    type="email"
                    name="email"
                    required
                    className="w-full px-6 py-4 bg-black/50 border border-purple-500/50 rounded-xl focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 text-white text-lg transition-all"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label className="block text-purple-300 font-semibold mb-2 text-lg">Message</label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    className="w-full px-6 py-4 bg-black/50 border border-purple-500/50 rounded-xl focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 text-white text-lg transition-all resize-none"
                    placeholder="Tell me about your experience level and what you'd like to learn..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-5 text-xl font-bold text-black bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl hover:scale-105 transition-all duration-300 shadow-[0_0_30px_rgba(168,85,247,0.6)] hover:shadow-[0_0_50px_rgba(168,85,247,0.9)] flex items-center justify-center gap-2"
                >
                  <Zap className="w-6 h-6" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Contact Footer */}
      <footer className="py-16 px-4 border-t border-purple-500/30 relative">
        <div className="absolute inset-0 bg-gradient-to-t from-purple-900/10 to-transparent"></div>

        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-black mb-6 bg-gradient-to-r from-purple-400 to-pink-500 text-transparent bg-clip-text">
              Get In Touch
            </h3>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center text-lg">
              <a href="mailto:kamron@shockwaveguitar.com" className="flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors">
                <Mail className="w-5 h-5" />
                kamron@shockwaveguitar.com
              </a>
              <a href="tel:+1234567890" className="flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors">
                <Phone className="w-5 h-5" />
                (123) 456-7890
              </a>
            </div>
          </div>

          <div className="text-center text-gray-500 text-sm">
            <p className="mb-2">&copy; 2025 Shockwave Guitar Lessons. All rights reserved.</p>
            <p className="flex items-center justify-center gap-2">
              Made with <Music className="w-4 h-4 text-purple-500" /> and passion
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
