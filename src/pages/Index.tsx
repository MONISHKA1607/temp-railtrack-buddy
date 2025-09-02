import { Link } from "react-router-dom";
import { ArrowRight, QrCode, Shield, Zap, Train, BarChart3, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import { useAuth } from "@/contexts/AuthContext";
import { AuthModal } from "@/components/AuthModal";
import { useState } from "react";
import heroImage from "@/assets/railway-hero.jpg";

const Index = () => {
  const { isAuthenticated } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);

  const handleBarcodeClick = () => {
    if (!isAuthenticated) {
      setShowAuthModal(true);
    }
  };

  const features = [
    {
      icon: QrCode,
      title: "Barcode Generation",
      description: "Generate unique barcodes for railway components with comprehensive tracking details."
    },
    {
      icon: Shield,
      title: "Component Tracking",
      description: "Track maintenance history, warranty information, and lifecycle of railway components."
    },
    {
      icon: Zap,
      title: "Real-time Updates",
      description: "Instantly update component status and location across the railway network."
    },
    {
      icon: BarChart3,
      title: "Analytics Dashboard",
      description: "Comprehensive insights into component usage, maintenance patterns, and efficiency."
    }
  ];

  const stats = [
    { label: "Components Tracked", value: "50,000+" },
    { label: "Railway Zones", value: "16" },
    { label: "Active Users", value: "1,200+" },
    { label: "Uptime", value: "99.9%" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative py-16 sm:py-20 lg:py-32 overflow-hidden">
        {/* Railway Track Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        
        {/* Railway Tracks with Perspective */}
        <div className="absolute inset-0 overflow-hidden" style={{perspective: '1000px'}}>
          {/* Main Track 1 */}
          <div className="absolute top-1/4 left-0 w-full h-16 transform-gpu animate-track-move-1" style={{transformStyle: 'preserve-3d'}}>
            {/* Rails */}
            <div className="absolute top-2 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gray-400 to-transparent opacity-60"></div>
            <div className="absolute bottom-2 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gray-400 to-transparent opacity-60"></div>
            
            {/* Railway Sleepers */}
            <div className="flex justify-between items-center h-full px-4">
              {Array.from({length: 20}, (_, i) => (
                <div 
                  key={i}
                  className="w-2 h-12 bg-gradient-to-b from-amber-800 to-amber-900 opacity-40 transform rotate-90"
                  style={{animationDelay: `${i * 0.1}s`}}
                ></div>
              ))}
            </div>
          </div>
          
          {/* Main Track 2 */}
          <div className="absolute top-2/3 left-0 w-full h-16 transform-gpu animate-track-move-2" style={{transformStyle: 'preserve-3d'}}>
            {/* Rails */}
            <div className="absolute top-2 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gray-400 to-transparent opacity-60"></div>
            <div className="absolute bottom-2 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gray-400 to-transparent opacity-60"></div>
            
            {/* Railway Sleepers */}
            <div className="flex justify-between items-center h-full px-4">
              {Array.from({length: 20}, (_, i) => (
                <div 
                  key={i}
                  className="w-2 h-12 bg-gradient-to-b from-amber-800 to-amber-900 opacity-40 transform rotate-90"
                  style={{animationDelay: `${i * 0.15}s`}}
                ></div>
              ))}
            </div>
          </div>
          
          {/* Additional Perspective Tracks */}
          <div className="absolute top-1/2 left-0 w-full h-12 transform-gpu animate-track-move-3 opacity-30" style={{transformStyle: 'preserve-3d'}}>
            {/* Rails */}
            <div className="absolute top-1 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-500 to-transparent"></div>
            <div className="absolute bottom-1 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-500 to-transparent"></div>
            
            {/* Railway Sleepers */}
            <div className="flex justify-between items-center h-full px-8">
              {Array.from({length: 15}, (_, i) => (
                <div 
                  key={i}
                  className="w-1 h-8 bg-amber-700 opacity-50 transform rotate-90"
                ></div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Railway Infrastructure Elements */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          {/* Signal Lights */}
          <div className="absolute top-1/6 left-1/4 w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <div className="absolute top-1/6 left-3/4 w-2 h-2 bg-red-400 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
          <div className="absolute top-5/6 left-1/3 w-2 h-2 bg-yellow-400 rounded-full animate-pulse" style={{animationDelay: '2s'}}></div>
          <div className="absolute top-5/6 right-1/3 w-2 h-2 bg-green-400 rounded-full animate-pulse" style={{animationDelay: '3s'}}></div>
          
          {/* Railway Poles */}
          <div className="absolute top-0 left-1/5 w-px h-full bg-gradient-to-b from-transparent via-gray-600 to-transparent opacity-30"></div>
          <div className="absolute top-0 right-1/5 w-px h-full bg-gradient-to-b from-transparent via-gray-600 to-transparent opacity-30"></div>
          <div className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-transparent via-gray-600 to-transparent opacity-20"></div>
        </div>
        
        {/* Futuristic Animated Train Elements */}
        <div className="absolute inset-0 pointer-events-none z-10">
          {/* Cyber Train 1 - High-tech bullet train */}
          <div className="absolute top-1/4 left-0 animate-cyber-train-left">
            <div className="relative">
              {/* Energy Trail */}
              <div className="absolute -left-20 top-1/2 transform -translate-y-1/2 w-20 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-cyan-600 animate-pulse"></div>
              
              {/* Main Train Body */}
              <div className="flex items-center space-x-0">
                {/* Futuristic Engine */}
                <div className="relative w-32 h-12 bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-600 rounded-r-full shadow-2xl border border-cyan-300 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent"></div>
                  <div className="absolute top-1 left-1 w-2 h-2 bg-white rounded-full animate-ping"></div>
                  <div className="absolute bottom-1 left-1 w-2 h-2 bg-red-400 rounded-full animate-pulse"></div>
                  <div className="w-full h-full flex items-center justify-center">
                    <Train className="h-6 w-6 text-white drop-shadow-lg" />
                  </div>
                  {/* Glow Effect */}
                  <div className="absolute inset-0 rounded-r-full bg-cyan-400/30 blur-sm"></div>
                </div>
                
                {/* Energy Cars */}
                <div className="w-16 h-8 bg-gradient-to-r from-blue-600 to-purple-600 border border-blue-400 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent"></div>
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-1 h-4 bg-cyan-300 animate-pulse"></div>
                </div>
                <div className="w-16 h-8 bg-gradient-to-r from-purple-600 to-pink-600 border border-purple-400 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent"></div>
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-1 h-4 bg-purple-300 animate-pulse"></div>
                </div>
              </div>
              
              {/* Speed Lines */}
              <div className="absolute top-1/2 -right-10 transform -translate-y-1/2 w-10 h-0.5 bg-gradient-to-r from-cyan-400 to-transparent animate-pulse"></div>
            </div>
          </div>
          
          {/* Cyber Train 2 - Neon maglev */}
          <div className="absolute top-2/3 right-0 animate-cyber-train-right">
            <div className="relative">
              {/* Energy Trail */}
              <div className="absolute -right-20 top-1/2 transform -translate-y-1/2 w-20 h-1 bg-gradient-to-l from-transparent via-orange-400 to-red-500 animate-pulse"></div>
              
              {/* Main Train Body */}
              <div className="flex items-center space-x-0 flex-row-reverse">
                {/* Futuristic Engine */}
                <div className="relative w-32 h-12 bg-gradient-to-l from-orange-400 via-red-500 to-orange-600 rounded-l-full shadow-2xl border border-orange-300 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-l from-white/20 to-transparent"></div>
                  <div className="absolute top-1 right-1 w-2 h-2 bg-white rounded-full animate-ping"></div>
                  <div className="absolute bottom-1 right-1 w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
                  <div className="w-full h-full flex items-center justify-center">
                    <Train className="h-6 w-6 text-white drop-shadow-lg transform rotate-180" />
                  </div>
                  {/* Glow Effect */}
                  <div className="absolute inset-0 rounded-l-full bg-orange-400/30 blur-sm"></div>
                </div>
                
                {/* Energy Cars */}
                <div className="w-16 h-8 bg-gradient-to-l from-red-600 to-pink-600 border border-red-400 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-l from-white/10 to-transparent"></div>
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-1 h-4 bg-orange-300 animate-pulse"></div>
                </div>
                <div className="w-16 h-8 bg-gradient-to-l from-pink-600 to-purple-600 border border-pink-400 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-l from-white/10 to-transparent"></div>
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-1 h-4 bg-pink-300 animate-pulse"></div>
                </div>
              </div>
              
              {/* Speed Lines */}
              <div className="absolute top-1/2 -left-10 transform -translate-y-1/2 w-10 h-0.5 bg-gradient-to-l from-orange-400 to-transparent animate-pulse"></div>
            </div>
          </div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6">
              <span className="block">Railway Component</span>
              <span className="block bg-gradient-to-r from-railway-gold to-white bg-clip-text text-transparent">
                Management System
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-white/90 mb-6 sm:mb-8 max-w-3xl mx-auto px-2">
              Streamline your railway component tracking with advanced barcode technology. 
              Generate, scan, and manage component lifecycles across the entire Indian Railways network.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">
              <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90 shadow-elegant w-full sm:w-auto">
                <Link to="/login">
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 sm:py-16 bg-accent/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-1 sm:mb-2">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">
              Advanced Component Management
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto px-2">
              Comprehensive tools designed specifically for Indian Railways component tracking and management needs.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="shadow-card hover:shadow-elegant transition-shadow">
                <CardHeader className="pb-3">
                  <div className="bg-gradient-primary p-2.5 sm:p-3 w-fit rounded-lg mb-3 sm:mb-4">
                    <feature.icon className="h-5 w-5 sm:h-6 sm:w-6 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-base sm:text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <CardDescription className="text-xs sm:text-sm">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-20 bg-gradient-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <Train className="h-12 w-12 sm:h-16 sm:w-16 text-white mx-auto mb-4 sm:mb-6" />
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4 sm:mb-6 px-2">
              Ready to Transform Your Component Management?
            </h2>
            <p className="text-lg sm:text-xl text-white/90 mb-6 sm:mb-8 px-2">
              Join thousands of railway professionals already using our system to streamline operations.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">
              <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90 w-full sm:w-auto">
                <Link to="/login">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="bg-gradient-primary p-2 rounded-lg">
                <Train className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold">Indian Railways</span>
            </div>
            <p className="text-background/70 mb-4">
              Component Management System - Ensuring Safety and Efficiency
            </p>
            <div className="flex justify-center space-x-6 text-sm text-background/70">
              <a href="#" className="hover:text-background transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-background transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-background transition-colors">Support</a>
            </div>
            <div className="mt-6 pt-6 border-t border-background/20">
              <p className="text-sm text-background/70">
                © 2024 Indian Railways. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
      
      <AuthModal 
        isOpen={showAuthModal} 
        onClose={() => setShowAuthModal(false)} 
      />
    </div>
  );
};

export default Index;