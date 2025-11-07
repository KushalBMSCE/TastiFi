import React, { useEffect, useState } from 'react';

const LandingPage = ({ setCurrentPage }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Intersection Observer for fade-in animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in');
        }
      });
    }, observerOptions);

    // Observe all fade-in elements
    const fadeElements = document.querySelectorAll('.fade-trigger');
    fadeElements.forEach(el => observer.observe(el));

    // Stats counter animation
    const animateStats = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = entry.target;
          const finalValue = target.textContent;
          const isNumber = !isNaN(parseInt(finalValue));
          
          if (isNumber) {
            const numValue = parseInt(finalValue.replace(/[^\d]/g, ''));
            let current = 0;
            const increment = numValue / 60;
            
            const timer = setInterval(() => {
              current += increment;
              if (current >= numValue) {
                target.textContent = finalValue;
                clearInterval(timer);
              } else {
                const suffix = finalValue.includes('K') ? 'K+' : finalValue.includes('★') ? '★' : finalValue.includes('Min') ? ' Min' : '+';
                target.textContent = Math.floor(current) + (suffix === ' Min' ? ' Min' : suffix === '★' ? '★' : suffix);
              }
            }, 50);
          }
        }
      });
    };

    const statsObserver = new IntersectionObserver(animateStats, { threshold: 0.5 });
    const statsNumbers = document.querySelectorAll('.stat-number');
    statsNumbers.forEach(stat => statsObserver.observe(stat));

    return () => {
      observer.disconnect();
      statsObserver.disconnect();
    };
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-black/98 backdrop-blur-lg shadow-lg shadow-orange-500/10' : 'bg-black/95 backdrop-blur-lg'}`}>
        <div className="max-w-7xl mx-auto px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="text-3xl font-jockey font-bold bg-gradient-to-r from-orange-500 to-orange-300 bg-clip-text text-transparent">
              TastiFi
            </div>
            <ul className="hidden md:flex space-x-8">
              <li><button onClick={() => scrollToSection('home')} className="text-white hover:text-orange-500 transition-all hover:-translate-y-1 relative group">
                Home
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-orange-500 to-orange-300 transition-all group-hover:w-full"></span>
              </button></li>
              <li><button onClick={() => scrollToSection('features')} className="text-white hover:text-orange-500 transition-all hover:-translate-y-1 relative group">
                Features
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-orange-500 to-orange-300 transition-all group-hover:w-full"></span>
              </button></li>
              <li><button onClick={() => scrollToSection('about')} className="text-white hover:text-orange-500 transition-all hover:-translate-y-1 relative group">
                About
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-orange-500 to-orange-300 transition-all group-hover:w-full"></span>
              </button></li>
              <li><button onClick={() => scrollToSection('contact')} className="text-white hover:text-orange-500 transition-all hover:-translate-y-1 relative group">
                Contact
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-orange-500 to-orange-300 transition-all group-hover:w-full"></span>
              </button></li>
            </ul>
            <button 
              onClick={() => setCurrentPage('login')}
              className="bg-gradient-to-r from-orange-500 to-orange-400 text-white px-6 py-3 rounded-full font-semibold hover:-translate-y-1 hover:shadow-lg hover:shadow-orange-500/40 transition-all"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center relative bg-gradient-radial from-orange-500/10 via-transparent to-black overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-32 left-32 w-4 h-4 bg-orange-500/30 rounded-full animate-pulse"></div>
          <div className="absolute top-96 right-32 w-3 h-3 bg-orange-300/40 rounded-full animate-pulse delay-1000"></div>
          <div className="absolute bottom-32 left-48 w-5 h-5 bg-orange-500/20 rounded-full animate-pulse delay-2000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-8 animate-fade-in-left">
            <h1 className="text-5xl md:text-7xl font-bold leading-tight bg-gradient-to-r from-white to-orange-500 bg-clip-text text-transparent">
              Taste the Future of Food Delivery
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Experience lightning-fast delivery, premium restaurants, and flavors that transport you to culinary paradise. Your next favorite meal is just a tap away.
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => setCurrentPage('login')}
                className="bg-gradient-to-r from-orange-500 to-orange-400 text-white px-8 py-4 rounded-full font-semibold text-lg hover:-translate-y-2 hover:shadow-xl hover:shadow-orange-500/40 transition-all"
              >
                Order Now
              </button>
              <button className="border-2 border-orange-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-orange-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-orange-500/30 transition-all">
                Watch Demo
              </button>
            </div>
          </div>

          <div className="flex justify-center animate-fade-in-right">
            <div className="relative">
              {/* Food Delivery Visual */}
              <div className="relative w-96 h-96">
                {/* Central Hub */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-gradient-to-br from-orange-500 to-orange-400 rounded-full flex items-center justify-center shadow-2xl shadow-orange-500/50 animate-pulse">
                  <div className="text-white text-center">
                    <div className="text-4xl mb-2">🚀</div>
                    <div className="text-sm font-bold">TastiFi</div>
                  </div>
                </div>
                
                {/* Orbiting Food Items */}
                <div className="absolute inset-0 animate-spin-slow">
                  {[
                    { emoji: '🍕', delay: '0s', size: 'w-16 h-16', position: 'top-0 left-1/2 transform -translate-x-1/2' },
                    { emoji: '🍔', delay: '1s', size: 'w-14 h-14', position: 'top-1/4 right-0 transform -translate-y-1/2' },
                    { emoji: '🍜', delay: '2s', size: 'w-12 h-12', position: 'bottom-0 left-1/2 transform -translate-x-1/2' },
                    { emoji: '🌮', delay: '3s', size: 'w-16 h-16', position: 'top-1/4 left-0 transform -translate-y-1/2' },
                    { emoji: '🍣', delay: '4s', size: 'w-12 h-12', position: 'top-3/4 right-8' },
                    { emoji: '🥗', delay: '5s', size: 'w-14 h-14', position: 'top-3/4 left-8' }
                  ].map((item, idx) => (
                    <div key={idx} className={`absolute ${item.position} ${item.size} bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center border border-orange-500/30 animate-bounce-gentle`} style={{ animationDelay: item.delay }}>
                      <span className="text-2xl">{item.emoji}</span>
                    </div>
                  ))}
                </div>
                
                {/* Delivery Routes */}
                <div className="absolute inset-0">
                  <svg className="w-full h-full" viewBox="0 0 400 400">
                    <defs>
                      <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#f97316" stopOpacity="0.3"/>
                        <stop offset="50%" stopColor="#f97316" stopOpacity="0.8"/>
                        <stop offset="100%" stopColor="#f97316" stopOpacity="0.3"/>
                      </linearGradient>
                    </defs>
                    <circle cx="200" cy="200" r="120" fill="none" stroke="url(#routeGradient)" strokeWidth="2" strokeDasharray="8,4" className="animate-dash"/>
                    <circle cx="200" cy="200" r="160" fill="none" stroke="url(#routeGradient)" strokeWidth="1" strokeDasharray="6,6" className="animate-dash-reverse"/>
                  </svg>
                </div>
                
                {/* Floating Stats */}
                <div className="absolute -top-8 -left-8 bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-orange-500/20">
                  <div className="text-orange-400 text-sm font-semibold">⚡ 15 min</div>
                  <div className="text-white text-xs">Fast Delivery</div>
                </div>
                
                <div className="absolute -bottom-8 -right-8 bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-orange-500/20">
                  <div className="text-orange-400 text-sm font-semibold">⭐ 4.9</div>
                  <div className="text-white text-xs">User Rating</div>
                </div>
                
                <div className="absolute top-8 -right-12 bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-orange-500/20">
                  <div className="text-orange-400 text-sm font-semibold">🍽️ 1000+</div>
                  <div className="text-white text-xs">Restaurants</div>
                </div>
                
                {/* Glowing Particles */}
                <div className="absolute top-20 left-12 w-2 h-2 bg-orange-400 rounded-full animate-ping"></div>
                <div className="absolute bottom-24 right-16 w-3 h-3 bg-orange-300 rounded-full animate-ping delay-1000"></div>
                <div className="absolute top-32 right-24 w-1 h-1 bg-orange-500 rounded-full animate-ping delay-2000"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center fade-trigger">
            <div>
              <h3 className="stat-number text-5xl font-bold bg-gradient-to-r from-orange-500 to-orange-300 bg-clip-text text-transparent mb-2">50K+</h3>
              <p className="text-gray-400 text-lg">Happy Customers</p>
            </div>
            <div>
              <h3 className="stat-number text-5xl font-bold bg-gradient-to-r from-orange-500 to-orange-300 bg-clip-text text-transparent mb-2">1000+</h3>
              <p className="text-gray-400 text-lg">Partner Restaurants</p>
            </div>
            <div>
              <h3 className="stat-number text-5xl font-bold bg-gradient-to-r from-orange-500 to-orange-300 bg-clip-text text-transparent mb-2">15 Min</h3>
              <p className="text-gray-400 text-lg">Average Delivery</p>
            </div>
            <div>
              <h3 className="stat-number text-5xl font-bold bg-gradient-to-r from-orange-500 to-orange-300 bg-clip-text text-transparent mb-2">4.9★</h3>
              <p className="text-gray-400 text-lg">User Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-32 bg-gray-900 relative">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-500 to-transparent"></div>
        
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16 fade-trigger">
            <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-white to-orange-500 bg-clip-text text-transparent">
              Why Choose TastiFi?
            </h2>
            <p className="text-xl text-gray-400">Revolutionary features that make food delivery effortless and enjoyable</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: '🚀', title: 'Lightning Fast', desc: 'AI-powered logistics ensure your food arrives hot and fresh in record time. Our smart routing system optimizes every delivery.' },
              { icon: '🍽️', title: 'Premium Quality', desc: 'Curated selection of top-rated restaurants and artisanal food makers. Quality is our promise, taste is our guarantee.' },
              { icon: '📍', title: 'Real-time Tracking', desc: 'Know exactly where your food is every step of the way. GPS tracking and live updates keep you informed and excited.' },
              { icon: '💳', title: 'Secure Payments', desc: 'Bank-level security with multiple payment options. Pay with confidence using cards, digital wallets, or cryptocurrency.' },
              { icon: '🎯', title: 'Smart Recommendations', desc: 'AI learns your preferences to suggest perfect meals. Discover new favorites tailored just for your taste buds.' },
              { icon: '🌱', title: 'Eco-Friendly', desc: 'Carbon-neutral delivery with sustainable packaging. Enjoy great food while caring for our planet\'s future.' }
            ].map((feature, index) => (
              <div key={index} className="fade-trigger bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-orange-500/10 hover:border-orange-500/30 hover:-translate-y-3 hover:shadow-2xl hover:shadow-orange-500/20 transition-all duration-300 text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-orange-400 rounded-full flex items-center justify-center text-3xl mb-6 mx-auto">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-semibold mb-4 text-white">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-gradient-to-r from-orange-500 to-orange-400 text-center text-white">
        <div className="max-w-4xl mx-auto px-8">
          <h2 className="text-5xl font-bold mb-4">Ready to Transform Your Dining Experience?</h2>
          <p className="text-2xl mb-8 opacity-90">Join thousands of food lovers who've discovered the future of food delivery</p>
          <div className="flex flex-wrap justify-center gap-4">
            <button 
              onClick={() => setCurrentPage('login')}
              className="bg-white text-orange-500 px-8 py-4 rounded-full font-semibold text-lg hover:-translate-y-2 hover:shadow-xl hover:shadow-white/30 transition-all"
            >
              Download App
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-orange-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-white/30 transition-all">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-black py-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-orange-500 text-xl font-semibold mb-4">TastiFi</h3>
              <p className="text-gray-400 leading-relaxed">Revolutionizing food delivery with cutting-edge technology and uncompromising quality.</p>
            </div>
            <div>
              <h3 className="text-orange-500 text-xl font-semibold mb-4">Quick Links</h3>
              <div className="space-y-2">
                <p><button className="text-gray-400 hover:text-orange-500 transition-colors">About Us</button></p>
                <p><button className="text-gray-400 hover:text-orange-500 transition-colors">Careers</button></p>
                <p><button className="text-gray-400 hover:text-orange-500 transition-colors">Partner With Us</button></p>
                <p><button className="text-gray-400 hover:text-orange-500 transition-colors">Help Center</button></p>
              </div>
            </div>
            <div>
              <h3 className="text-orange-500 text-xl font-semibold mb-4">Contact</h3>
              <div className="space-y-2 text-gray-400">
                <p>support@tastifi.com</p>
                <p>1-800-TASTIFI</p>
                <p>Available 24/7</p>
              </div>
            </div>
          </div>
          <div className="text-center pt-8 border-t border-gray-800 text-gray-500">
            <p>&copy; 2025 TastiFi. All rights reserved. | Privacy Policy | Terms of Service</p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fade-in-left {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fade-in-right {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-20px) scale(1.02); }
        }

        .animate-fade-in-left {
          animation: fade-in-left 1s ease-out;
        }

        .animate-fade-in-right {
          animation: fade-in-right 1s ease-out;
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .fade-trigger {
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.6s ease;
        }

        .animate-fade-in {
          opacity: 1;
          transform: translateY(0);
        }

        .bg-gradient-radial {
          background: radial-gradient(ellipse at center, rgba(255, 102, 51, 0.1) 0%, rgba(10, 10, 10, 1) 70%);
        }
      `}</style>
    </div>
  );
};

export default LandingPage;