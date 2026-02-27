import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Music, Upload, BarChart3, DollarSign, Play, ArrowRight, Sparkles, TrendingUp, Globe, Headphones, Radio, Disc, Users, Award, Clock, Shield, Zap, Star, CheckCircle, ChevronRight, Menu, X, Instagram, Twitter, Facebook, Youtube } from 'lucide-react';

export default function Landing() {
  const [scrollY, setScrollY] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    const handleMouseMove = (e) => setMousePosition({ x: e.clientX, y: e.clientY });
    
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Indie Artist",
      content: "SonicDistro transformed my career. My music is now on every major platform and I'm earning more than ever.",
      image: "https://images.unsplash.com/photo-1494790108755-2616b332c5ca?w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "Mike Chen",
      role: "Producer",
      content: "The analytics dashboard is incredible. I can track my streams in real-time and make better decisions.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "Emma Davis",
      role: "Singer-Songwriter",
      content: "Finally a platform that puts artists first. The support team is amazing and the royalties are fair.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
    }
  ];

  const platforms = [
    { name: "Spotify", logo: "https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg", color: "bg-green-500" },
    { name: "Apple Music", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Apple_Music_icon.svg/100px-Apple_Music_icon.svg.png", color: "bg-gray-800" },
    { name: "Amazon Music", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Amazon_Music_logo.svg/100px-Amazon_Music_logo.svg.png", color: "bg-orange-500" },
    { name: "YouTube Music", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/YouTube_Music_icon.svg/100px-YouTube_Music_icon.svg.png", color: "bg-red-500" },
    { name: "Tidal", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Tidal_logo.svg/100px-Tidal_logo.svg.png", color: "bg-black" },
    { name: "Deezer", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/Deezer_logo.svg/100px-Deezer_logo.svg.png", color: "bg-purple-500" },
    { name: "SoundCloud", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/SoundCloud_logo.svg/100px-SoundCloud_logo.svg.png", color: "bg-orange-400" },
    { name: "Pandora", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Pandora_logo.svg/100px-Pandora_logo.svg.png", color: "bg-blue-500" }
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Enhanced Animated Background */}
      <div className="fixed inset-0 opacity-10">
        <div 
          className="absolute inset-0 transition-transform duration-1000 ease-out"
          style={{
            backgroundImage: `repeating-linear-gradient(
              45deg,
              transparent,
              transparent 35px,
              rgba(239, 68, 68, 0.1) 35px,
              rgba(239, 68, 68, 0.1) 70px
            )`,
            transform: `translateY(${scrollY * 0.3}px) rotate(${mousePosition.x * 0.01}deg)`
          }}
        />
      </div>
      
      {/* Enhanced Floating Particles */}
      <div className="fixed inset-0 pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-red-500 rounded-full animate-pulse"
            style={{
              left: `${10 + i * 8}%`,
              top: `${5 + i * 8}%`,
              animationDelay: `${i * 0.3}s`,
              animationDuration: `${2 + i * 0.2}s`,
              transform: `scale(${0.5 + Math.random() * 0.5})`
            }}
          />
        ))}
      </div>
      {/* Revolutionary Premium Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${scrollY > 100 ? 'bg-black/95 backdrop-blur-2xl border-b border-red-600/20 py-3' : 'bg-transparent py-6'}`} 
              style={{ transform: scrollY > 200 ? 'translateY(-100%)' : 'translateY(0)' }}>
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 group">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-red-600 via-red-500 to-red-600 rounded-xl blur-xl opacity-0 group-hover:opacity-60 transition-all duration-700 animate-pulse" />
                <div className="relative bg-gradient-to-br from-red-600 to-red-500 p-3 rounded-xl shadow-xl shadow-red-600/40 transition-all duration-700 group-hover:scale-110 group-hover:rotate-6">
                  <Music className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-black text-white transition-all duration-700 group-hover:text-red-500 tracking-tight">SonicDistro</span>
                <span className="text-xs text-red-400 tracking-[0.2em] uppercase transition-all duration-700 group-hover:text-red-300 font-bold">Elite Distribution</span>
              </div>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {['Features', 'Platforms', 'Pricing', 'About', 'Blog', 'Contact', 'Artists'].map((item, index) => (
                <a 
                  key={item}
                  href={`#${item.toLowerCase()}`} 
                  className="relative text-gray-300 hover:text-white transition-all duration-400 group text-xs font-bold tracking-wider"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <span className="relative z-10">{item}</span>
                  <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-red-600 via-red-500 to-red-600 transition-all duration-700 group-hover:w-full" />
                  <div className="absolute inset-0 bg-gradient-to-r from-red-600/20 to-transparent rounded-lg scale-0 group-hover:scale-100 transition-transform duration-400 -z-10" />
                </a>
              ))}
              <Link 
                to="/login" 
                className="relative text-gray-300 hover:text-white transition-all duration-400 group text-xs font-bold tracking-wider px-3 py-1"
              >
                <span className="relative z-10">Login</span>
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-red-600 via-red-500 to-red-600 transition-all duration-700 group-hover:w-full" />
              </Link>
              <Link 
                to="/register" 
                className="relative group bg-gradient-to-r from-red-600 via-red-500 to-red-600 text-white px-6 py-2 rounded-xl hover:shadow-xl hover:shadow-red-600/40 transition-all duration-700 hover:scale-105 overflow-hidden font-black tracking-wider text-xs"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-red-700 via-red-600 to-red-700 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left" />
                <span className="relative z-10 flex items-center">
                  GET STARTED
                  <ArrowRight className="inline-block ml-1 w-4 h-4 transition-transform duration-400 group-hover:translate-x-1" />
                </span>
              </Link>
            </nav>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden relative group"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <div className="absolute inset-0 bg-red-600/30 rounded-xl scale-0 group-hover:scale-100 transition-transform duration-400" />
              {isMenuOpen ? <X className="w-6 h-6 text-white relative z-10" /> : <Menu className="w-6 h-6 text-white relative z-10" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-black/95 backdrop-blur-2xl border-b border-red-600/20">
            <nav className="container mx-auto px-6 py-8 space-y-6">
              {['Features', 'Platforms', 'Pricing', 'About', 'Blog', 'Contact', 'Artists'].map((item) => (
                <a 
                  key={item}
                  href={`#${item.toLowerCase()}`} 
                  className="block text-gray-300 hover:text-white transition-colors duration-400 text-lg font-bold tracking-wide"
                >
                  {item}
                </a>
              ))}
              <Link to="/login" className="block text-gray-300 hover:text-white transition-colors duration-400 text-lg font-bold tracking-wide">
                Logo
              </Link>
              <Link 
                to="/register" 
                className="block bg-gradient-to-r from-red-600 via-red-500 to-red-600 text-white px-8 py-3 rounded-xl hover:shadow-xl transition-all duration-400 text-center font-black tracking-wider text-lg"
              >
                GET STARTED
              </Link>
            </nav>
          </div>
        )}
      </header>

      {/* Revolutionary Hero Section */}
      <section className="relative z-10 min-h-screen flex items-center justify-center overflow-hidden pt-40">
        {/* Dynamic Background System */}
        <div className="absolute inset-0">
          {/* Primary Background Video */}
          <video 
            className="absolute inset-0 w-full h-full object-cover scale-110"
            autoPlay
            muted
            loop
            playsInline
          >
            <source src="/back.mp4" type="video/mp4" />
          </video>
          
          {/* Secondary Background Layer */}
          <img 
            src="/ref.jpeg"
            alt="Music Production Studio"
            className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
          />
          
          {/* Advanced Overlay System */}
          <div className="absolute inset-0 bg-gradient-to-br from-black/95 via-gray-900/50 to-black/95" />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/20 via-transparent to-gray-800/10" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-black/70" />
        </div>
        
        {/* Dynamic Visual Elements */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Animated Particles */}
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-gray-400 rounded-full animate-pulse"
              style={{
                left: `${15 + i * 10}%`,
                top: `${10 + i * 12}%`,
                animationDelay: `${i * 0.4}s`,
                animationDuration: `${3 + i * 0.3}s`,
                transform: `scale(${0.8 + Math.random() * 0.7})`
              }}
            />
          ))}
          
          {/* Floating Orbs */}
          <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-gray-600/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-gray-700/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '3s' }} />
          <div className="absolute top-1/2 left-1/2 w-[200px] h-[200px] bg-gray-600/8 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }} />
        </div>
        
        {/* Advanced Grid Pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="h-full w-full" style={{
            backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
            animation: 'grid-move 20s linear infinite'
          }} />
        </div>

        <div className="relative container mx-auto px-8">
          <div className="max-w-6xl mx-auto">
            {/* Revolutionary Content Layout */}
            <div className="text-center mb-16">
              {/* Elite Status Badge */}
              <div className="inline-flex items-center bg-gray-800/60 border border-gray-700/50 rounded-full px-6 py-3 mb-12 backdrop-blur-xl animate-fade-in-up shadow-2xl shadow-gray-900/30">
                <div className="w-2 h-2 bg-gray-400 rounded-full mr-3 animate-pulse" />
                <span className="text-gray-300 text-sm font-black tracking-widest uppercase">Elite Platform - 50,000+ Professional Artists</span>
                <div className="w-2 h-2 bg-gray-400 rounded-full ml-3 animate-pulse" />
              </div>
              
              {/* Revolutionary Headline */}
              <div className="mb-12">
                <h1 className="text-3xl lg:text-5xl font-black leading-tight mb-6">
                  <span className="block text-white mb-4 animate-fade-in-up tracking-tight drop-shadow-lg">
                    Evolve
                  </span>
                  <span className="block bg-gradient-to-r from-gray-400 via-gray-300 to-gray-400 bg-clip-text text-transparent animate-fade-in-up animation-delay-200 relative drop-shadow-lg">
                    MUSIC DISTRIBUTION
                    <div className="absolute -top-3 -right-10 w-12 h-12">
                      <div className="w-full h-full bg-gradient-to-br from-gray-600 to-gray-500 rounded-full flex items-center justify-center animate-spin shadow-xl shadow-gray-600/50" style={{ animationDuration: '3s' }}>
                        <Sparkles className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </span>
                </h1>
                <p className="text-lg text-gray-400 leading-relaxed animate-fade-in-up animation-delay-400 max-w-4xl mx-auto font-light drop-shadow-md mb-6">
                  Transform your music career with cutting-edge distribution to 150+ global platforms. 
                  <span className="text-gray-300 font-bold">Keep 100% royalties</span> and access elite analytics.
                </p>
                <p className="text-base text-gray-500 animate-fade-in-up animation-delay-500 max-w-3xl mx-auto">
                  Join the revolution. Your music deserves worldwide recognition.
                </p>
              </div>
              
              {/* Revolutionary CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-fade-in-up animation-delay-600">
                <Link 
                  to="/register"
                  className="group relative bg-gradient-to-r from-gray-700 via-gray-600 to-gray-700 text-white px-12 py-4 rounded-xl hover:shadow-xl hover:shadow-gray-700/40 transition-all duration-700 hover:scale-105 flex items-center justify-center overflow-hidden backdrop-blur-xl font-black text-lg tracking-wider"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left" />
                  <span className="relative z-10 flex items-center">
                    START REVOLUTION
                    <ArrowRight className="ml-3 w-5 h-5 transition-transform duration-400 group-hover:translate-x-2" />
                  </span>
                </Link>
                <button className="group relative border-2 border-gray-600/30 text-white px-12 py-4 rounded-xl hover:bg-gray-800/10 hover:border-gray-600/50 transition-all duration-700 hover:scale-105 flex items-center justify-center backdrop-blur-xl font-black text-lg tracking-wider">
                  <div className="w-10 h-10 bg-gray-800/20 rounded-xl flex items-center justify-center mr-3 group-hover:bg-gray-600 transition-colors duration-400">
                    <Play className="w-5 h-5 text-white" />
                  </div>
                  <span>WATCH DEMO</span>
                </button>
              </div>

              {/* Elite Stats Display */}
              <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto animate-fade-in-up animation-delay-800">
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-gray-700/20 to-transparent rounded-xl scale-0 group-hover:scale-100 transition-transform duration-700" />
                  <div className="relative">
                    <div className="text-3xl font-black text-white mb-2 drop-shadow-lg">150+</div>
                    <div className="text-sm text-gray-400 tracking-widest uppercase font-bold">Platforms</div>
                  </div>
                </div>
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-gray-700/20 to-transparent rounded-xl scale-0 group-hover:scale-100 transition-transform duration-700" />
                  <div className="relative">
                    <div className="text-3xl font-black text-white mb-2 drop-shadow-lg">100%</div>
                    <div className="text-sm text-gray-400 tracking-widest uppercase font-bold">Royalties</div>
                  </div>
                </div>
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-gray-700/20 to-transparent rounded-xl scale-0 group-hover:scale-100 transition-transform duration-700" />
                  <div className="relative">
                    <div className="text-3xl font-black text-white mb-2 drop-shadow-lg">24/7</div>
                    <div className="text-sm text-gray-400 tracking-widest uppercase font-bold">Support</div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Revolutionary Dashboard Preview */}
            <div className="relative animate-fade-in-up animation-delay-400">
              <div className="relative max-w-4xl mx-auto">
                {/* Main Dashboard */}
                <div className="relative rounded-2xl overflow-hidden shadow-xl shadow-gray-800/30 backdrop-blur-xl border border-gray-700/30">
                  <img 
                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=600&fit=crop"
                    alt="Professional Music Distribution Dashboard"
                    className="w-full h-auto object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                </div>
                
                {/* Advanced Floating Elements */}
                <div className="absolute -top-6 -right-6 bg-gradient-to-br from-gray-900/95 to-gray-800/95 border border-gray-700/50 rounded-xl p-4 shadow-xl backdrop-blur-xl animate-float">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse shadow-lg shadow-green-500/50" />
                    <span className="text-white text-sm font-black tracking-wide">LIVE ANALYTICS</span>
                  </div>
                  <div className="mt-2 text-2xl font-black text-green-400">+47.8%</div>
                  <div className="text-xs text-gray-400 font-bold">Stream Growth</div>
                </div>
                
                <div className="absolute -bottom-6 -left-6 bg-gradient-to-br from-gray-900/95 to-gray-800/95 border border-gray-700/50 rounded-xl p-4 shadow-xl backdrop-blur-xl animate-float" style={{ animationDelay: '1.5s' }}>
                  <div className="flex items-center space-x-3 mb-2">
                    <TrendingUp className="w-5 h-5 text-gray-400" />
                    <span className="text-white text-sm font-black tracking-wide">TOTAL REVENUE</span>
                  </div>
                  <div className="text-2xl font-black text-white">$28.7K</div>
                  <div className="text-xs text-gray-400 font-bold">This Month</div>
                </div>

                {/* Premium Border Effect */}
                <div className="absolute inset-0 rounded-2xl border border-gray-700/30 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Premium Platforms Section */}
      <section id="platforms" className="relative z-10 py-24 bg-gradient-to-b from-gray-900/20 to-transparent">
        <div className="container mx-auto px-8">
          <div className="text-center mb-20">
            <div className="inline-flex items-center bg-red-600/10 border border-red-600/20 rounded-full px-4 py-2 mb-6">
              <Globe className="w-4 h-4 text-red-400 mr-2" />
              <span className="text-red-400 text-sm font-medium tracking-wide">GLOBAL REACH</span>
            </div>
            <h2 className="text-5xl lg:text-6xl font-bold text-white mb-6">
              Available on <span className="bg-gradient-to-r from-red-500 to-red-400 bg-clip-text text-transparent">All Major Platforms</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed font-light">
              Your music reaches every corner of the digital music ecosystem through our premium distribution network
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {platforms.map((platform, index) => (
              <div 
                key={platform.name}
                className="group relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700/50 rounded-2xl p-8 text-center hover:border-red-600/50 transition-all duration-700 hover:scale-105 hover:bg-gradient-to-br hover:from-gray-800/70 hover:to-gray-900/70"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-red-600/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <div className="relative">
                  <div className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 bg-white/10 backdrop-blur-sm group-hover:scale-110 transition-transform duration-500 shadow-lg">
                    <img 
                      src={platform.logo} 
                      alt={platform.name}
                      className="w-12 h-12 object-contain filter brightness-0 invert"
                    />
                  </div>
                  <h3 className="text-white font-semibold text-lg mb-2">{platform.name}</h3>
                  <div className="flex items-center justify-center text-gray-500 text-sm">
                    <CheckCircle className="w-3 h-3 text-green-500 mr-1" />
                    <span>Available</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-16">
            <div className="inline-flex items-center bg-gray-800/50 border border-gray-700 rounded-full px-8 py-4 backdrop-blur-sm">
              <div className="flex -space-x-2 mr-4">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="w-8 h-8 bg-white/10 rounded-full border-2 border-gray-800 flex items-center justify-center backdrop-blur-sm">
                    <img 
                      src={platforms[i].logo} 
                      alt={platforms[i].name}
                      className="w-5 h-5 object-contain filter brightness-0 invert"
                    />
                  </div>
                ))}
              </div>
              <span className="text-gray-300 font-medium">And 140+ more platforms worldwide</span>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="relative z-10 py-20 bg-gray-900/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
              Simple <span className="text-red-500">Pricing</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Choose the plan that fits your career stage
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                name: "Starter",
                price: "Free",
                desc: "Perfect for emerging artists",
                features: [
                  "Upload up to 5 tracks",
                  "Basic analytics",
                  "50+ platforms",
                  "Monthly payouts"
                ],
                highlighted: false
              },
              {
                name: "Professional",
                price: "$19/month",
                desc: "For serious artists",
                features: [
                  "Unlimited uploads",
                  "Advanced analytics",
                  "150+ platforms",
                  "Weekly payouts",
                  "Priority support",
                  "Promotion tools"
                ],
                highlighted: true
              },
              {
                name: "Label",
                price: "$99/month",
                desc: "For record labels",
                features: [
                  "Multiple artist accounts",
                  "White-label analytics",
                  "All platforms",
                  "Daily payouts",
                  "Dedicated support",
                  "API access",
                  "Custom branding"
                ],
                highlighted: false
              }
            ].map((plan, index) => (
              <div 
                key={index}
                className={`relative bg-gray-900/50 border rounded-xl p-8 transition-all duration-300 hover:scale-105 ${plan.highlighted ? 'border-red-600 bg-gray-800/50' : 'border-gray-800 hover:border-red-600/50'}`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-red-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </div>
                )}
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <div className="text-4xl font-bold text-red-500 mb-4">{plan.price}</div>
                <p className="text-gray-400 mb-6">{plan.desc}</p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center text-gray-300">
                      <CheckCircle className="w-5 h-5 text-red-500 mr-3 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link 
                  to="/register"
                  className={`w-full py-3 rounded-lg font-medium transition-all duration-300 block text-center ${
                    plan.highlighted 
                      ? 'bg-red-600 text-white hover:bg-red-700' 
                      : 'border border-gray-700 text-white hover:bg-gray-800'
                  }`}
                >
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Features Section */}
      <section id="features" className="relative z-10 py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
              Everything You Need to <span className="text-red-500">Succeed</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Professional tools designed for independent artists
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { 
                icon: Upload, 
                title: 'Easy Upload', 
                desc: 'Upload your music and artwork in minutes with our intuitive interface',
                features: ['Drag & Drop', 'Multiple Formats', 'Instant Preview']
              },
              { 
                icon: BarChart3, 
                title: 'Real Analytics', 
                desc: 'Track your streams, downloads, and earnings in real-time',
                features: ['Live Dashboard', 'Detailed Reports', 'Revenue Tracking']
              },
              { 
                icon: DollarSign, 
                title: 'Fair Royalties', 
                desc: 'Keep 100% of what you earn with transparent payments',
                features: ['Monthly Payouts', 'Transparent Reports', 'No Hidden Fees']
              },
              { 
                icon: Shield, 
                title: 'Content Protection', 
                desc: 'Advanced copyright protection and content ID management',
                features: ['Copyright Registration', 'Content ID', 'Anti-Piracy']
              },
              { 
                icon: Users, 
                title: 'Artist Tools', 
                desc: 'Professional tools to grow your fanbase and career',
                features: ['Fan Analytics', 'Social Media Tools', 'Promotion Tools']
              },
              { 
                icon: Clock, 
                title: 'Fast Release', 
                desc: 'Get your music live on platforms within 48 hours',
                features: ['48-Hour Release', 'Pre-Release Marketing', 'Scheduling']
              }
            ].map((feature, index) => (
              <div 
                key={index}
                className="group bg-gray-900/50 border border-gray-800 rounded-xl p-8 hover:border-red-600/50 transition-all duration-500 hover:bg-gray-800/50 hover:scale-105 hover:shadow-xl hover:shadow-red-600/10 relative overflow-hidden"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-red-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative">
                  <div className="w-16 h-16 bg-red-600/20 border border-red-600/30 rounded-lg flex items-center justify-center mb-6 group-hover:bg-red-600/30 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <feature.icon className="w-8 h-8 text-red-500 transition-transform duration-300 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-red-500 rounded-lg blur-md opacity-0 group-hover:opacity-30 transition-opacity duration-300" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-red-500 transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 mb-6 leading-relaxed">{feature.desc}</p>
                  <ul className="space-y-2">
                    {feature.features.map((item, i) => (
                      <li key={i} className="flex items-center text-gray-300 text-sm">
                        <CheckCircle className="w-4 h-4 text-red-500 mr-2 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="relative z-10 py-20 bg-gray-900/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
              How <span className="text-red-500">SonicDistro</span> Works
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Get your music distributed worldwide in three simple steps
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: 1,
                title: "Upload Your Music",
                desc: "Upload your audio files, artwork, and metadata in minutes",
                image: "https://images.unsplash.com/photo-1614149162883-504ce4d1399a?w=400&h=300&fit=crop"
              },
              {
                step: 2,
                title: "Choose Platforms",
                desc: "Select where you want your music distributed",
                image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop"
              },
              {
                step: 3,
                title: "Track & Earn",
                desc: "Monitor your performance and collect royalties",
                image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop"
              }
            ].map((item, index) => (
              <div key={index} className="relative group">
                <div className="relative overflow-hidden rounded-xl mb-6">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute top-4 left-4 w-10 h-10 bg-red-600 text-white rounded-full flex items-center justify-center font-bold">
                    {item.step}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="relative z-10 py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
              What <span className="text-red-500">Artists</span> Say
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Join thousands of successful artists on SonicDistro
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className={`bg-gray-900/50 border border-gray-800 rounded-xl p-8 transition-all duration-300 hover:border-red-600/50 hover:bg-gray-800/50 hover:scale-105 cursor-pointer ${activeTestimonial === index ? 'border-red-600/50 bg-gray-800/50' : ''}`}
                onClick={() => setActiveTestimonial(index)}
              >
                <div className="flex items-center mb-6">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full mr-4"
                  />
                  <div>
                    <h4 className="text-white font-bold">{testimonial.name}</h4>
                    <p className="text-gray-400 text-sm">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-500 fill-current" />
                  ))}
                </div>
                <p className="text-gray-300 italic">"{testimonial.content}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced CTA Section */}
      <section className="relative z-10 py-24 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="relative bg-gradient-to-r from-red-600/20 to-red-500/20 rounded-3xl p-12 lg:p-16 border border-red-600/30">
            <div className="absolute inset-0 bg-red-600/10 rounded-3xl blur-3xl animate-pulse" />
            <div className="relative z-10 text-center">
              <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
                Ready to Share Your <span className="text-red-500">Music?</span>
              </h2>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Join thousands of artists distributing their music worldwide and building successful careers
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  to="/register"
                  className="group bg-red-600 text-white px-10 py-4 rounded-lg hover:bg-red-700 transition-all duration-300 hover:shadow-xl hover:shadow-red-600/25 hover:scale-105 relative overflow-hidden"
                >
                  <span className="relative z-10 flex items-center justify-center font-medium">
                    Start Free Today
                    <ArrowRight className="ml-2 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                </Link>
                <button className="group border border-gray-600 text-white px-10 py-4 rounded-lg hover:bg-gray-800 transition-all duration-300 hover:scale-105">
                  Schedule Demo
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Footer */}
      <footer className="relative z-10 border-t border-gray-800 py-16 bg-black/90">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center space-x-2 mb-6">
                <Music className="w-8 h-8 text-red-500" />
                <span className="text-2xl font-bold text-white">SonicDistro</span>
              </div>
              <p className="text-gray-400 mb-6">
                Empowering independent artists worldwide with professional music distribution tools.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-red-500 transition-colors duration-300">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-red-500 transition-colors duration-300">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-red-500 transition-colors duration-300">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-red-500 transition-colors duration-300">
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>
            
            <div>
              <h3 className="text-white font-bold mb-4">Product</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">Features</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">Pricing</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">Platforms</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">Analytics</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-white font-bold mb-4">Company</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">About</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">Blog</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">Careers</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">Press</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-white font-bold mb-4">Support</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">Help Center</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">Contact</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">API Docs</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">Status</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="flex items-center space-x-2 mb-4 md:mb-0">
                <Music className="w-5 h-5 text-red-500" />
                <span className="text-gray-400">© 2024 SonicDistro. All rights reserved.</span>
              </div>
              <div className="flex space-x-8">
                <a href="#" className="text-gray-400 hover:text-red-500 transition-colors duration-300">Privacy Policy</a>
                <a href="#" className="text-gray-400 hover:text-red-500 transition-colors duration-300">Terms of Service</a>
                <a href="#" className="text-gray-400 hover:text-red-500 transition-colors duration-300">Cookie Policy</a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Enhanced Custom Animation Styles */}
      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(3deg);
          }
        }

        @keyframes glow {
          0%, 100% {
            box-shadow: 0 0 30px rgba(239, 68, 68, 0.4);
          }
          50% {
            box-shadow: 0 0 60px rgba(239, 68, 68, 0.8);
          }
        }

        @keyframes grid-move {
          0% {
            transform: translate(0, 0);
          }
          100% {
            transform: translate(60px, 60px);
          }
        }

        @keyframes pulse-glow {
          0%, 100% {
            opacity: 0.6;
            transform: scale(1);
          }
          50% {
            opacity: 1;
            transform: scale(1.1);
          }
        }

        .animate-fade-in-up {
          animation: fade-in-up 1s ease-out forwards;
          opacity: 0;
        }

        .animation-delay-200 {
          animation-delay: 0.2s;
        }

        .animation-delay-400 {
          animation-delay: 0.4s;
        }

        .animation-delay-500 {
          animation-delay: 0.5s;
        }

        .animation-delay-600 {
          animation-delay: 0.6s;
        }

        .animation-delay-800 {
          animation-delay: 0.8s;
        }

        .animate-float {
          animation: float 4s ease-in-out infinite;
        }

        .animate-glow {
          animation: glow 3s ease-in-out infinite;
        }

        .animate-pulse-glow {
          animation: pulse-glow 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
