import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Music, Eye, EyeOff, ArrowRight } from 'lucide-react';

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  useEffect(() => {
    // Add background video to login page
    const video = document.createElement('video');
    video.src = '/back.mp4';
    video.autoplay = true;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.className = 'absolute inset-0 w-full h-full object-cover scale-110';
    
    const backgroundContainer = document.getElementById('login-background');
    if (backgroundContainer) {
      backgroundContainer.appendChild(video);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Login attempt:', formData);
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background Video Container */}
      <div id="login-background" className="absolute inset-0">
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
      
      {/* Login Form Container */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-8">
        <div className="w-full max-w-md">
          {/* Logo Section */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center space-x-3 group">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-gray-600 via-gray-500 to-gray-600 rounded-xl blur-xl opacity-0 group-hover:opacity-60 transition-all duration-700 animate-pulse" />
                <div className="relative bg-gradient-to-br from-gray-600 to-gray-500 p-3 rounded-xl shadow-xl shadow-gray-600/40 transition-all duration-700 group-hover:scale-110 group-hover:rotate-6">
                  <Music className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-black text-white transition-all duration-700 group-hover:text-gray-400 tracking-tight">SonicDistro</span>
                <span className="text-xs text-gray-400 tracking-[0.2em] uppercase transition-all duration-700 group-hover:text-gray-300 font-bold">Elite Distribution</span>
              </div>
            </div>
          </div>
          
          {/* Login Card */}
          <div className="bg-gray-900/60 backdrop-blur-xl rounded-2xl shadow-2xl shadow-gray-900/30 border border-gray-700/50 p-8">
            {/* Header */}
            <div className="text-center mb-8">
              <h2 className="text-3xl font-black text-white mb-4">Welcome Back</h2>
              <p className="text-gray-300 text-lg">Sign in to your account to continue</p>
            </div>
            
            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600/50 rounded-xl focus:ring-2 focus:ring-gray-400 focus:border-gray-400 outline-none transition text-white placeholder-gray-500"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600/50 rounded-xl focus:ring-2 focus:ring-gray-400 focus:border-gray-400 outline-none transition text-white placeholder-gray-500"
                    placeholder="•••••"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-300 transition-colors duration-300"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember"
                    type="checkbox"
                    className="w-4 h-4 bg-gray-600/50 border border-gray-600/50 rounded focus:ring-2 focus:ring-gray-400"
                  />
                  <label htmlFor="remember" className="ml-2 text-sm text-gray-300">
                    Remember me
                  </label>
                </div>
                <a href="#" className="text-sm text-gray-400 hover:text-gray-300 transition-colors duration-300">
                  Forgot password?
                </a>
              </div>
              
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-gray-700 via-gray-600 to-gray-700 text-white py-3 rounded-xl hover:shadow-xl hover:shadow-gray-600/40 transition-all duration-700 hover:scale-105 font-black text-lg tracking-wide"
              >
                Sign In
              </button>
            </form>
            
            {/* Divider */}
            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-700/50"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-gray-900/60 text-gray-400">Don't have an account?</span>
              </div>
            </div>
            
            {/* Sign Up Link */}
            <div className="text-center">
              <Link
                to="/register"
                className="inline-flex items-center text-gray-400 hover:text-gray-300 transition-colors duration-300 font-medium"
              >
                Create a free account
                <ArrowRight className="ml-2 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
