import React, { useState, useEffect, useRef } from 'react';
import Dashboard from './Dashboard';
import AdminPanel from './AdminPanel';
import './index.css';
import './dashboard.css';
import './admin.css';

const AppRouter = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [user, setUser] = useState(null);

  const navigateToPage = (page) => {
    setCurrentPage(page);
  };

  const navigateToDashboard = (userData) => {
    setUser(userData);
    setCurrentPage('dashboard');
  };

  const navigateToAdmin = (userData) => {
    setUser(userData);
    setCurrentPage('admin');
  };

  const navigateToHome = () => {
    setUser(null);
    setCurrentPage('home');
  };

  if (currentPage === 'dashboard') {
    return <Dashboard user={user} onLogout={navigateToHome} />;
  }

  if (currentPage === 'admin') {
    return <AdminPanel user={user} onLogout={navigateToHome} />;
  }

  return <HomePage onNavigateToDashboard={navigateToDashboard} onNavigateToAdmin={navigateToAdmin} />;
};

const HomePage = ({ onNavigateToDashboard, onNavigateToAdmin }) => {
  const [currentDemo, setCurrentDemo] = useState(0);
  const [animatedCounts, setAnimatedCounts] = useState({
    water: 0,
    yield: 0,
    cost: 0,
    farmers: 0
  });
  const [isVisible, setIsVisible] = useState({});
  const [isScrolled, setIsScrolled] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showSignupModal, setShowSignupModal] = useState(false);
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(false);
  const demoCarouselRef = useRef(null);

  // Scroll detection for navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Demo slides data
  const demoSlides = [
    {
      title: "Smart Irrigation Dashboard",
      image: "🌱",
      description: "Monitor soil moisture and automate watering schedules"
    },
    {
      title: "Crop Health Detection",
      image: "🔍",
      description: "AI-powered disease and pest identification"
    },
    {
      title: "Weather Intelligence",
      image: "⛅",
      description: "Real-time weather alerts and forecasting"
    },
    {
      title: "Yield Prediction",
      image: "📊",
      description: "Predictive analytics for harvest planning"
    }
  ];

  // Features data
  const features = [
    {
      icon: "💧",
      title: "Smart Irrigation",
      description: "Automated watering based on soil moisture and weather data"
    },
    {
      icon: "🌿",
      title: "Fertilizer Optimization",
      description: "AI-powered nutrient recommendations for optimal growth"
    },
    {
      icon: "🔍",
      title: "Crop Health Detection",
      description: "Early disease and pest identification using computer vision"
    },
    {
      icon: "📈",
      title: "Yield Forecasting",
      description: "Predict harvest outcomes with machine learning models"
    },
    {
      icon: "🌤️",
      title: "Weather Alerts",
      description: "Real-time weather monitoring and alerts"
    },
    {
      icon: "🤖",
      title: "AI Assistant",
      description: "Voice-enabled farming advisor in multiple languages"
    }
  ];

  // Timeline steps
  const timelineSteps = [
    {
      icon: "📡",
      title: "Sense",
      description: "IoT sensors collect real-time farm data"
    },
    {
      icon: "🧠",
      title: "Analyze",
      description: "AI processes data for insights"
    },
    {
      icon: "💡",
      title: "Recommend",
      description: "Smart suggestions for farming actions"
    },
    {
      icon: "🎯",
      title: "Act",
      description: "Automated or guided implementation"
    },
    {
      icon: "📊",
      title: "Improve",
      description: "Continuous learning and optimization"
    }
  ];

  // Testimonials data
  const testimonials = [
    {
      name: "Rajesh Kumar",
      region: "Punjab, India",
      crop: "Wheat & Rice",
      image: "👨‍🌾",
      quote: "AgriNexus increased my yield by 40% while saving 30% water. The AI recommendations are incredibly accurate.",
      rating: 5
    },
    {
      name: "Maria Santos",
      region: "São Paulo, Brazil",
      crop: "Coffee",
      image: "👩‍🌾",
      quote: "The pest detection feature saved my entire coffee plantation. Early warnings helped me act quickly.",
      rating: 5
    },
    {
      name: "John Mitchell",
      region: "Iowa, USA",
      crop: "Corn & Soybean",
      image: "👨‍🌾",
      quote: "Weather intelligence and yield forecasting have revolutionized my farming operations.",
      rating: 5
    }
  ];

  // Auto-rotating demo carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentDemo((prev) => (prev + 1) % demoSlides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Intersection Observer for animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({
              ...prev,
              [entry.target.id]: true
            }));
          }
        });
      },
      { threshold: 0.1 }
    );

    const sections = document.querySelectorAll('[data-animate]');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  // Animated counters with enhanced effects
  useEffect(() => {
    if (isVisible['benefits']) {
      const counters = [
        { key: 'water', target: 30, suffix: '%' },
        { key: 'yield', target: 40, suffix: '%' },
        { key: 'cost', target: 25, suffix: '%' },
        { key: 'farmers', target: 10000, suffix: '+' }
      ];

      counters.forEach(({ key, target }, index) => {
        setTimeout(() => {
          let current = 0;
          const increment = target / 60;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              current = target;
              clearInterval(timer);
            }
            setAnimatedCounts(prev => ({
              ...prev,
              [key]: Math.floor(current)
            }));
          }, 30);
        }, index * 200); // Stagger the counter animations
      });
    }
  }, [isVisible['benefits']]);

  // Form submission handler with animation
  const handleFormSubmit = (e) => {
    e.preventDefault();
    const button = e.target.querySelector('.cta-button');
    const originalText = button.innerHTML;
    
    // Loading state
    button.innerHTML = '⏳ Processing...';
    button.disabled = true;
    
    setTimeout(() => {
      // Success state
      button.innerHTML = '✅ Welcome to AgriNexus!';
      button.className += ' success-animation';
      
      // Confetti effect
      createConfetti();
      
      setTimeout(() => {
        button.innerHTML = originalText;
        button.disabled = false;
        button.className = button.className.replace(' success-animation', '');
      }, 3000);
    }, 2000);
  };

  // Confetti effect function
  const createConfetti = () => {
    const colors = ['#27AE60', '#F2C94C', '#56CCF2', '#E74C3C'];
    for (let i = 0; i < 50; i++) {
      const confetti = document.createElement('div');
      confetti.style.position = 'fixed';
      confetti.style.left = Math.random() * 100 + 'vw';
      confetti.style.top = '-10px';
      confetti.style.width = '10px';
      confetti.style.height = '10px';
      confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      confetti.style.pointerEvents = 'none';
      confetti.style.zIndex = '9999';
      confetti.style.animation = `confetti ${2 + Math.random() * 3}s ease-out forwards`;
      document.body.appendChild(confetti);
      
      setTimeout(() => {
        confetti.remove();
      }, 5000);
    }
  };

  // Smooth scroll function
  const smoothScrollTo = (elementId) => {
    const element = document.getElementById(elementId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Authentication functions
  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthLoading(true);
    
    const formData = new FormData(e.target);
    const email = formData.get('email');
    const password = formData.get('password');
    
    // Simulate API call
    setTimeout(() => {
      // Check for admin credentials
      const isAdmin = email === 'admin@agrinexus.com' || email.includes('admin');
      
      const userData = { 
        email, 
        name: email.split('@')[0], 
        farmType: isAdmin ? 'Administrator' : 'Mixed Farming',
        role: isAdmin ? 'admin' : 'farmer'
      };
      
      setUser(userData);
      setShowLoginModal(false);
      setAuthLoading(false);
      
      // Show success message
      const successMsg = document.createElement('div');
      successMsg.className = 'auth-success-toast';
      successMsg.innerHTML = isAdmin ? '🔑 Admin access granted!' : '✅ Welcome back to AgriNexus!';
      document.body.appendChild(successMsg);
      
      setTimeout(() => {
        successMsg.remove();
        // Navigate to appropriate dashboard
        if (isAdmin) {
          onNavigateToAdmin(userData);
        } else {
          onNavigateToDashboard(userData);
        }
      }, 2000);
    }, 1500);
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setAuthLoading(true);
    
    const formData = new FormData(e.target);
    const name = formData.get('name');
    const email = formData.get('email');
    const password = formData.get('password');
    const farmType = formData.get('farmType');
    
    // Simulate API call
    setTimeout(() => {
      const userData = { email, name, farmType };
      setUser(userData);
      setShowSignupModal(false);
      setAuthLoading(false);
      
      // Show success message with confetti
      createConfetti();
      const successMsg = document.createElement('div');
      successMsg.className = 'auth-success-toast';
      successMsg.innerHTML = '🎉 Welcome to AgriNexus! Let\'s grow together!';
      document.body.appendChild(successMsg);
      
      setTimeout(() => {
        successMsg.remove();
        // Navigate to dashboard
        onNavigateToDashboard(userData);
      }, 2000);
    }, 1500);
  };

  const handleLogout = () => {
    setUser(null);
    const successMsg = document.createElement('div');
    successMsg.className = 'auth-success-toast';
    successMsg.innerHTML = '👋 See you soon!';
    document.body.appendChild(successMsg);
    
    setTimeout(() => {
      successMsg.remove();
    }, 3000);
  };

  const openAuthModal = (isLogin = true) => {
    setIsLoginMode(isLogin);
    if (isLogin) {
      setShowLoginModal(true);
      setShowSignupModal(false);
    } else {
      setShowSignupModal(true);
      setShowLoginModal(false);
    }
  };

  const closeAuthModals = () => {
    setShowLoginModal(false);
    setShowSignupModal(false);
  };

  return (
    <div className="landing-page">
      {/* Floating Navigation */}
      <nav className={`floating-nav ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <div className="nav-logo">🌾 AgriNexus</div>
          <div className="nav-links">
            <a href="#features" className="nav-link">Features</a>
            <a href="#demo" className="nav-link">Demo</a>
            <a href="#benefits" className="nav-link">Benefits</a>
            <a href="#testimonials" className="nav-link">Reviews</a>
            {user ? (
              <div className="user-menu">
                <span className="user-greeting">Hi, {user.name}! 👋</span>
                <button onClick={handleLogout} className="nav-link logout-btn">Logout</button>
              </div>
            ) : (
              <div className="auth-buttons">
                <button onClick={() => openAuthModal(true)} className="nav-link login-btn">Login</button>
                <button onClick={() => openAuthModal(false)} className="nav-link cta">Sign Up</button>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section parallax-container">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Smarter Farming. Better Yields. Less Effort.</h1>
            <p className="hero-tagline">AI-Powered Smart Farming Platform</p>
            <p className="hero-description">
              AgriNexus blends AI, IoT sensors, and weather intelligence to automate irrigation, 
              optimize fertilizers, and protect crops—without extra effort.
            </p>
            <div className="hero-buttons">
              <a href="#signup" className="btn btn-primary btn-large">Get Started</a>
              <a href="#demo" className="btn btn-secondary btn-large">Request Demo</a>
            </div>
          </div>
          <div className="floating-3d">🌾</div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features-section" data-animate>
        <div className="container">
          <h2 className="section-title">Powerful Features for Modern Farming</h2>
          <div className={`features-grid ${isVisible['features'] ? 'animate-in' : ''}`}>
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="feature-card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section id="demo" className="demo-section" data-animate>
        <div className="container">
          <h2 className="section-title">See AgriNexus in Action</h2>
          <div className={`demo-carousel ${isVisible['demo'] ? 'animate-in' : ''}`} ref={demoCarouselRef}>
            <div className="demo-slides">
              {demoSlides.map((slide, index) => (
                <div 
                  key={index}
                  className={`demo-slide ${index === currentDemo ? 'active' : ''}`}
                >
                  <div className="demo-image">{slide.image}</div>
                  <h3 className="demo-title">{slide.title}</h3>
                  <p className="demo-description">{slide.description}</p>
                </div>
              ))}
            </div>
            <div className="demo-indicators">
              {demoSlides.map((_, index) => (
                <button
                  key={index}
                  className={`demo-indicator ${index === currentDemo ? 'active' : ''}`}
                  onClick={() => setCurrentDemo(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="benefits-section" data-animate>
        <div className="container">
          <h2 className="section-title">Proven Impact Metrics</h2>
          <div className={`benefits-grid ${isVisible['benefits'] ? 'animate-in' : ''}`}>
            <div className="benefit-card">
              <div className="benefit-number">{animatedCounts.water}%</div>
              <div className="benefit-label">Water Saved</div>
            </div>
            <div className="benefit-card">
              <div className="benefit-number">{animatedCounts.yield}%</div>
              <div className="benefit-label">Yield Increase</div>
            </div>
            <div className="benefit-card">
              <div className="benefit-number">{animatedCounts.cost}%</div>
              <div className="benefit-label">Cost Reduction</div>
            </div>
            <div className="benefit-card">
              <div className="benefit-number">{animatedCounts.farmers}+</div>
              <div className="benefit-label">Happy Farmers</div>
            </div>
          </div>
          
          {/* Animated SVG Lines */}
          <div className="benefits-flow">
            <svg className="flow-diagram" viewBox="0 0 800 200">
              <defs>
                <linearGradient id="flowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="var(--primary-green)" />
                  <stop offset="50%" stopColor="var(--accent-blue)" />
                  <stop offset="100%" stopColor="var(--secondary-yellow)" />
                </linearGradient>
              </defs>
              <path 
                d="M 50 100 Q 200 50 400 100 T 750 100" 
                stroke="url(#flowGradient)" 
                strokeWidth="3" 
                fill="none"
                className={`flow-line ${isVisible['benefits'] ? 'draw' : ''}`}
                strokeDasharray="1000"
                strokeDashoffset="1000"
              />
            </svg>
          </div>
        </div>
      </section>

      {/* How It Works Timeline */}
      <section id="timeline" className="timeline-section" data-animate>
        <div className="container">
          <h2 className="section-title">How AgriNexus Works</h2>
          <div className={`timeline ${isVisible['timeline'] ? 'animate-in' : ''}`}>
            {timelineSteps.map((step, index) => (
              <div 
                key={index} 
                className="timeline-step"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="timeline-icon">{step.icon}</div>
                <div className="timeline-content">
                  <h3 className="timeline-title">{step.title}</h3>
                  <p className="timeline-description">{step.description}</p>
                </div>
                {index < timelineSteps.length - 1 && <div className="timeline-arrow">→</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="testimonials-section" data-animate>
        <div className="container">
          <h2 className="section-title">What Farmers Say</h2>
          <div className={`testimonials-grid ${isVisible['testimonials'] ? 'animate-in' : ''}`}>
            {testimonials.map((testimonial, index) => (
              <div 
                key={index} 
                className="testimonial-card"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="testimonial-image">{testimonial.image}</div>
                <div className="testimonial-content">
                  <div className="testimonial-stars">
                    {'★'.repeat(testimonial.rating)}
                  </div>
                  <p className="testimonial-quote">"{testimonial.quote}"</p>
                  <div className="testimonial-author">
                    <div className="author-name">{testimonial.name}</div>
                    <div className="author-details">{testimonial.region} • {testimonial.crop}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="trust-section" data-animate>
        <div className="container">
          <h2 className="section-title">Trusted by Agricultural Leaders</h2>
          <div className={`trust-badges ${isVisible['trust-section'] ? 'animate-in' : ''}`}>
            <div className="trust-badge">🏆 Award Winning AI</div>
            <div className="trust-badge">🔒 Enterprise Security</div>
            <div className="trust-badge">🌍 Global Coverage</div>
            <div className="trust-badge">📱 Mobile First</div>
          </div>
        </div>
      </section>

      {/* Success Stories Section */}
      <section className="success-stories-section" data-animate>
        <div className="container">
          <h2 className="section-title">Success Stories from the Field</h2>
          <div className={`stories-grid ${isVisible['success-stories-section'] ? 'animate-in' : ''}`}>
            <div className="story-card featured">
              <div className="story-image">🌾</div>
              <div className="story-content">
                <h3>Maharastra Rice Farm</h3>
                <p className="story-stats">📈 +55% yield increase | 💧 -40% water usage</p>
                <p className="story-description">
                  "Our 500-acre rice farm in Maharashtra achieved record harvests using AgriNexus AI recommendations. 
                  The precision irrigation system alone saved us ₹2.5 lakhs per season."
                </p>
                <div className="story-author">- Ramesh Patil, Farm Owner</div>
              </div>
            </div>
            <div className="story-card">
              <div className="story-image">🥕</div>
              <div className="story-content">
                <h3>Organic Vegetable Collective</h3>
                <p className="story-stats">📊 100% organic certification | 🎯 Zero pesticide use</p>
                <p className="story-description">
                  "AgriNexus helped our 50-farmer collective achieve 100% organic certification through AI-powered 
                  pest prediction and natural treatment recommendations."
                </p>
                <div className="story-author">- Priya Sharma, Collective Leader</div>
              </div>
            </div>
            <div className="story-card">
              <div className="story-image">🌽</div>
              <div className="story-content">
                <h3>Precision Corn Farming</h3>
                <p className="story-stats">🎯 GPS-guided planting | 📈 +30% efficiency</p>
                <p className="story-description">
                  "Integrated GPS guidance with AgriNexus recommendations resulted in precise seed placement 
                  and optimal fertilizer application across 1000+ acres."
                </p>
                <div className="story-author">- David Johnson, Agro Engineer</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Stack Section */}
      <section className="tech-stack-section" data-animate>
        <div className="container">
          <h2 className="section-title">Powered by Cutting-Edge Technology</h2>
          <div className={`tech-grid ${isVisible['tech-stack-section'] ? 'animate-in' : ''}`}>
            <div className="tech-category">
              <h3>🤖 AI & Machine Learning</h3>
              <div className="tech-items">
                <div className="tech-item">Computer Vision</div>
                <div className="tech-item">Predictive Analytics</div>
                <div className="tech-item">Neural Networks</div>
                <div className="tech-item">Deep Learning</div>
              </div>
            </div>
            <div className="tech-category">
              <h3>🌐 IoT & Sensors</h3>
              <div className="tech-items">
                <div className="tech-item">Soil Moisture Sensors</div>
                <div className="tech-item">Weather Stations</div>
                <div className="tech-item">Drone Integration</div>
                <div className="tech-item">Satellite Imagery</div>
              </div>
            </div>
            <div className="tech-category">
              <h3>☁️ Cloud & Data</h3>
              <div className="tech-items">
                <div className="tech-item">Real-time Processing</div>
                <div className="tech-item">Edge Computing</div>
                <div className="tech-item">Blockchain Security</div>
                <div className="tech-item">Big Data Analytics</div>
              </div>
            </div>
            <div className="tech-category">
              <h3>📱 Mobile & Web</h3>
              <div className="tech-items">
                <div className="tech-item">Progressive Web App</div>
                <div className="tech-item">Cross-Platform Mobile</div>
                <div className="tech-item">Offline Synchronization</div>
                <div className="tech-item">Voice Interface</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Real-time Dashboard Preview */}
      <section className="dashboard-preview-section" data-animate>
        <div className="container">
          <h2 className="section-title">Real-time Farm Intelligence Dashboard</h2>
          <div className={`dashboard-preview ${isVisible['dashboard-preview-section'] ? 'animate-in' : ''}`}>
            <div className="dashboard-mockup">
              <div className="dashboard-header">
                <div className="dashboard-nav">🌾 AgriNexus Dashboard</div>
                <div className="dashboard-status">🟢 All Systems Online</div>
              </div>
              <div className="dashboard-content">
                <div className="dashboard-widgets">
                  <div className="widget weather">
                    <h4>🌤️ Weather</h4>
                    <div className="widget-data">28°C | Sunny</div>
                    <div className="widget-detail">Perfect for irrigation</div>
                  </div>
                  <div className="widget soil">
                    <h4>🌱 Soil Health</h4>
                    <div className="widget-data">85% Optimal</div>
                    <div className="widget-detail">pH: 6.8 | Nitrogen: Good</div>
                  </div>
                  <div className="widget irrigation">
                    <h4>💧 Irrigation</h4>
                    <div className="widget-data">Active</div>
                    <div className="widget-detail">Zone 3 scheduled: 6 AM</div>
                  </div>
                  <div className="widget alerts">
                    <h4>⚠️ Alerts</h4>
                    <div className="widget-data">2 Active</div>
                    <div className="widget-detail">Pest risk in Section B</div>
                  </div>
                </div>
                <div className="dashboard-chart">
                  <h4>📈 Crop Growth Progress</h4>
                  <div className="chart-placeholder">
                    <div className="chart-bars">
                      <div className="chart-bar" style={{height: '60%'}}></div>
                      <div className="chart-bar" style={{height: '75%'}}></div>
                      <div className="chart-bar" style={{height: '85%'}}></div>
                      <div className="chart-bar" style={{height: '90%'}}></div>
                      <div className="chart-bar animated" style={{height: '95%'}}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile App Preview */}
      <section className="mobile-app-section" data-animate>
        <div className="container">
          <h2 className="section-title">AgriNexus Mobile App</h2>
          <div className={`mobile-preview ${isVisible['mobile-app-section'] ? 'animate-in' : ''}`}>
            <div className="mobile-phones">
              <div className="phone-mockup phone-1">
                <div className="phone-screen">
                  <div className="phone-header">
                    <div className="phone-time">9:41</div>
                    <div className="phone-battery">🔋</div>
                  </div>
                  <div className="phone-content">
                    <h4>Farm Overview</h4>
                    <div className="phone-widgets">
                      <div className="phone-widget">💧 Irrigation: ON</div>
                      <div className="phone-widget">🌡️ Temp: 28°C</div>
                      <div className="phone-widget">🌱 Growth: 85%</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="phone-mockup phone-2">
                <div className="phone-screen">
                  <div className="phone-header">
                    <div className="phone-time">9:41</div>
                    <div className="phone-battery">🔋</div>
                  </div>
                  <div className="phone-content">
                    <h4>AI Recommendations</h4>
                    <div className="phone-chat">
                      <div className="chat-message ai">🤖 Apply fertilizer in Zone A today</div>
                      <div className="chat-message user">✅ Done</div>
                      <div className="chat-message ai">🌧️ Rain expected. Delay irrigation.</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="mobile-features">
              <h3>🚀 Mobile Features</h3>
              <div className="mobile-feature-list">
                <div className="mobile-feature">📱 Offline Mode Available</div>
                <div className="mobile-feature">🎤 Voice Commands</div>
                <div className="mobile-feature">📸 Crop Photo Analysis</div>
                <div className="mobile-feature">🔔 Smart Notifications</div>
                <div className="mobile-feature">🗺️ GPS Field Mapping</div>
                <div className="mobile-feature">📊 Real-time Analytics</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Environmental Impact */}
      <section className="environmental-section" data-animate>
        <div className="container">
          <h2 className="section-title">🌍 Environmental Impact</h2>
          <div className={`impact-stats ${isVisible['environmental-section'] ? 'animate-in' : ''}`}>
            <div className="impact-card">
              <div className="impact-icon">💧</div>
              <div className="impact-number">50M+</div>
              <div className="impact-label">Liters Water Saved</div>
              <div className="impact-description">Through precision irrigation across all partner farms</div>
            </div>
            <div className="impact-card">
              <div className="impact-icon">🌱</div>
              <div className="impact-number">30%</div>
              <div className="impact-label">Reduced Chemical Use</div>
              <div className="impact-description">AI-driven pest management reduces pesticide dependency</div>
            </div>
            <div className="impact-card">
              <div className="impact-icon">🌍</div>
              <div className="impact-number">500 tons</div>
              <div className="impact-label">CO₂ Emissions Saved</div>
              <div className="impact-description">Optimized logistics and reduced machinery usage</div>
            </div>
            <div className="impact-card">
              <div className="impact-icon">🌾</div>
              <div className="impact-number">95%</div>
              <div className="impact-label">Soil Health Improved</div>
              <div className="impact-description">Better nutrient management preserves soil quality</div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="pricing-preview-section" data-animate>
        <div className="container">
          <h2 className="section-title">Simple, Transparent Pricing</h2>
          <div className={`pricing-cards ${isVisible['pricing-preview-section'] ? 'animate-in' : ''}`}>
            <div className="pricing-card">
              <h3>🌱 Starter</h3>
              <div className="price">₹299<span>/month</span></div>
              <div className="price-features">
                <div className="feature">✅ Up to 5 acres</div>
                <div className="feature">✅ Basic AI recommendations</div>
                <div className="feature">✅ Weather alerts</div>
                <div className="feature">✅ Mobile app access</div>
              </div>
              <button className="pricing-btn">Start Free Trial</button>
            </div>
            <div className="pricing-card featured">
              <div className="popular-badge">Most Popular</div>
              <h3>🚜 Professional</h3>
              <div className="price">₹799<span>/month</span></div>
              <div className="price-features">
                <div className="feature">✅ Up to 50 acres</div>
                <div className="feature">✅ Advanced AI insights</div>
                <div className="feature">✅ IoT sensor integration</div>
                <div className="feature">✅ Expert consultation</div>
                <div className="feature">✅ Yield forecasting</div>
              </div>
              <button className="pricing-btn">Choose Professional</button>
            </div>
            <div className="pricing-card">
              <h3>🏭 Enterprise</h3>
              <div className="price">Custom<span>/month</span></div>
              <div className="price-features">
                <div className="feature">✅ Unlimited acres</div>
                <div className="feature">✅ Full platform access</div>
                <div className="feature">✅ Custom integrations</div>
                <div className="feature">✅ Dedicated support</div>
                <div className="feature">✅ Multi-farm management</div>
              </div>
              <button className="pricing-btn">Contact Sales</button>
            </div>
          </div>
        </div>
      </section>

      {/* Admin Panel Preview */}
      <section className="admin-preview-section" data-animate>
        <div className="container">
          <h2 className="section-title">Powerful Admin & Expert Tools</h2>
          <div className={`admin-cards ${isVisible['admin-preview-section'] ? 'animate-in' : ''}`}>
            <div className="admin-card">
              <h3>Admin Dashboard</h3>
              <div className="admin-features">
                <div className="admin-chart">📊</div>
                <ul>
                  <li>User Management</li>
                  <li>Farm Data Overview</li>
                  <li>Custom Rule Engine</li>
                  <li>Integration Control</li>
                </ul>
              </div>
            </div>
            <div className="admin-card">
              <h3>Expert Panel</h3>
              <div className="admin-features">
                <div className="admin-chart">🎯</div>
                <ul>
                  <li>Remote Advisory</li>
                  <li>Knowledge Hub</li>
                  <li>Experiment Tracking</li>
                  <li>AI Collaboration</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section id="signup" className="cta-section" data-animate>
        <div className="container">
          <div className={`cta-content ${isVisible['signup'] ? 'animate-in' : ''}`}>
            <h2 className="cta-title">Ready to Transform Your Farm?</h2>
            <p className="cta-description">Join thousands of farmers already using AgriNexus</p>
            
            <form className="signup-form" onSubmit={handleFormSubmit}>
              <div className="form-group">
                <input type="text" placeholder="Your Name" className="form-input" required />
              </div>
              <div className="form-group">
                <input type="email" placeholder="Email Address" className="form-input" required />
              </div>
              <div className="form-group">
                <input type="tel" placeholder="Phone Number" className="form-input" required />
              </div>
              <div className="form-group">
                <select className="form-input" required>
                  <option value="">Select Your Region</option>
                  <option value="india">India</option>
                  <option value="usa">United States</option>
                  <option value="brazil">Brazil</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <button type="submit" className="btn btn-primary btn-large cta-button">
                Start Optimizing in Minutes
              </button>
            </form>
            
            <div className="cta-secondary">
              <a href="#demo" className="btn btn-secondary">See it in Action</a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-wave">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" opacity=".25" className="shape-fill"></path>
            <path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" opacity=".5" className="shape-fill"></path>
            <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" className="shape-fill"></path>
          </svg>
        </div>
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <h3>AgriNexus</h3>
              <p>Smarter Farming for a Better Tomorrow</p>
            </div>
            <div className="footer-links">
              <div className="footer-column">
                <h4>Product</h4>
                <ul>
                  <li><a href="#features">Features</a></li>
                  <li><a href="#demo">Demo</a></li>
                  <li><a href="#pricing">Pricing</a></li>
                </ul>
              </div>
              <div className="footer-column">
                <h4>Support</h4>
                <ul>
                  <li><a href="#help">Help Center</a></li>
                  <li><a href="#contact">Contact</a></li>
                  <li><a href="#community">Community</a></li>
                </ul>
              </div>
              <div className="footer-column">
                <h4>Company</h4>
                <ul>
                  <li><a href="#about">About</a></li>
                  <li><a href="#blog">Blog</a></li>
                  <li><a href="#careers">Careers</a></li>
                </ul>
              </div>
              <div className="footer-column">
                <h4>Languages</h4>
                <ul>
                  <li><a href="#hindi">हिंदी</a></li>
                  <li><a href="#spanish">Español</a></li>
                  <li><a href="#portuguese">Português</a></li>
                </ul>
              </div>
            </div>
            <div className="footer-social">
              <a href="#" className="social-link">📘</a>
              <a href="#" className="social-link">🐦</a>
              <a href="#" className="social-link">📷</a>
              <a href="#" className="social-link">💼</a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2025 AgriNexus. All rights reserved. | Privacy Policy | Terms of Service</p>
          </div>
        </div>
      </footer>

      {/* Authentication Modals */}
      {(showLoginModal || showSignupModal) && (
        <div className="modal-overlay" onClick={closeAuthModals}>
          <div className="auth-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeAuthModals}>×</button>
            <div className="auth-modal-header">
              <h2>{isLoginMode ? 'Welcome Back!' : 'Join AgriNexus'}</h2>
              <p>{isLoginMode ? 'Sign in to your account' : 'Create your account and transform your farming'}</p>
            </div>
            <form className="auth-form" onSubmit={isLoginMode ? handleLogin : handleSignup}>
              {!isLoginMode && (
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Enter your full name"
                    required={!isLoginMode}
                  />
                </div>
              )}
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  placeholder="Enter your password"
                  required
                />
              </div>
              {!isLoginMode && (
                <div className="form-group">
                  <label htmlFor="farmType">Farm Type</label>
                  <select id="farmType" name="farmType" required>
                    <option value="">Select your farm type</option>
                    <option value="crop">Crop Production</option>
                    <option value="livestock">Livestock</option>
                    <option value="organic">Organic Farming</option>
                    <option value="greenhouse">Greenhouse</option>
                    <option value="mixed">Mixed Farming</option>
                  </select>
                </div>
              )}
              <button type="submit" className="auth-submit-btn" disabled={authLoading}>
                {authLoading ? (
                  <span className="loading-spinner"></span>
                ) : (
                  isLoginMode ? 'Sign In' : 'Create Account'
                )}
              </button>
            </form>
            <div className="auth-switch">
              <p>
                {isLoginMode ? "Don't have an account? " : "Already have an account? "}
                <button 
                  type="button" 
                  className="auth-switch-btn"
                  onClick={() => setIsLoginMode(!isLoginMode)}
                >
                  {isLoginMode ? 'Sign Up' : 'Sign In'}
                </button>
              </p>
            </div>
            {isLoginMode && (
              <div className="admin-demo-section">
                <div className="demo-divider">
                  <span>Demo Access</span>
                </div>
                <button 
                  type="button"
                  className="admin-demo-btn"
                  onClick={() => {
                    const adminData = { 
                      email: 'admin@agrinexus.com', 
                      name: 'Administrator', 
                      role: 'admin',
                      farmType: 'Administrator'
                    };
                    closeAuthModals();
                    const successMsg = document.createElement('div');
                    successMsg.className = 'auth-success-toast';
                    successMsg.innerHTML = '🔑 Admin demo access granted!';
                    document.body.appendChild(successMsg);
                    setTimeout(() => {
                      successMsg.remove();
                      onNavigateToAdmin(adminData);
                    }, 1500);
                  }}
                >
                  🏛️ Try Admin Panel Demo
                </button>
              </div>
            )}
            <div className="auth-features">
              <div className="auth-feature">
                <span className="auth-feature-icon">🌱</span>
                <span>Smart Crop Monitoring</span>
              </div>
              <div className="auth-feature">
                <span className="auth-feature-icon">📊</span>
                <span>AI-Powered Analytics</span>
              </div>
              <div className="auth-feature">
                <span className="auth-feature-icon">🚨</span>
                <span>Real-time Alerts</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Success Notification with Confetti */}
      <div id="confetti-container" className="confetti-container"></div>

      {/* Scroll to Top Button */}
      <button 
        className={`scroll-to-top ${isScrolled ? 'visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll to top"
      >
        ↑
      </button>
    </div>
  );
};

function App() {
  return <AppRouter />;
}

export default App;
