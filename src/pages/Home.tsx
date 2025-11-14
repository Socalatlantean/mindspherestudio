import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { WavyBackground } from "@/components/WavyBackground";
import { Link } from "react-router-dom";
import { Brain, Sparkles, Users, BookOpen, Lightbulb, Zap, Database, Activity, Eye, FileText, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-background" />
        <WavyBackground />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
        
        <div className="container relative z-10 mx-auto px-6 text-center">
          <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 animate-fade-up leading-tight">
            Engineering Human Systems
            <br />
            <span className="text-gradient">for a More Conscious Future</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-3xl mx-auto animate-fade-up leading-relaxed" style={{ animationDelay: "0.2s" }}>
            A research-driven think tank exploring adaptive technology, human behavior, 
            and the future architecture of consciousness.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-up" style={{ animationDelay: "0.4s" }}>
            <Link to="/app">
              <Button size="lg" className="rounded-full shadow-lg">
                Explore the Ecosystem
              </Button>
            </Link>
            <Link to="/blog">
              <Button size="lg" variant="outline" className="rounded-full">
                Join the Network
              </Button>
            </Link>
          </div>
        </div>
      </section>
      
      {/* 3-Pillar Identity */}
      <section className="py-24 bg-gradient-to-b from-background to-secondary/30">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center space-y-6 mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold">
              What Mindsphere Is
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              A multi-domain research ecosystem bridging consciousness, technology, and lived experience.
            </p>
          </div>
          
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="glass-effect p-8 hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center mb-6">
                <Lightbulb className="w-8 h-8 text-primary-foreground" />
              </div>
              <h3 className="font-serif text-2xl font-semibold mb-4">Think Tank</h3>
              <p className="text-muted-foreground leading-relaxed">
                Research on consciousness, adaptive systems, design ethics, and future intelligence. 
                We document emerging patterns in human-technology interaction.
              </p>
            </Card>

            <Card className="glass-effect p-8 hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-accent to-primary-glow rounded-2xl flex items-center justify-center mb-6">
                <Zap className="w-8 h-8 text-accent-foreground" />
              </div>
              <h3 className="font-serif text-2xl font-semibold mb-4">Technology Lab</h3>
              <p className="text-muted-foreground leading-relaxed">
                Mindsphere App serves as an adaptive human-systems interface—integrating psychology, 
                AI, and real-time behavioral modeling.
              </p>
            </Card>

            <Card className="glass-effect p-8 hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-primary-glow to-primary rounded-2xl flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-primary-foreground" />
              </div>
              <h3 className="font-serif text-2xl font-semibold mb-4">Experiential Studios</h3>
              <p className="text-muted-foreground leading-relaxed">
                Retreats, summits, and integration labs function as living laboratories 
                for testing and refining new consciousness models.
              </p>
            </Card>
          </div>
        </div>
      </section>
      
      {/* Why Mindsphere Exists */}
      <section className="py-24 bg-gradient-to-b from-secondary/30 to-background">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-center mb-12">
              Why Mindsphere Exists
            </h2>
            
            <div className="glass-effect rounded-2xl p-10 mb-12">
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                We live in an era of accelerated technology, cognitive overload, and systemic complexity. 
                The tools we use to navigate reality are evolving faster than our capacity to integrate them consciously.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Mindsphere exists to bridge that gap—building adaptive systems that honor human psychology 
                while embracing technological progress. We focus on ethics, awareness, and the conscious design 
                of tools that enhance rather than extract.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              <div className="text-center space-y-2">
                <Database className="w-10 h-10 mx-auto text-primary" />
                <h4 className="font-semibold">Adaptive Intelligence</h4>
              </div>
              <div className="text-center space-y-2">
                <Activity className="w-10 h-10 mx-auto text-accent" />
                <h4 className="font-semibold">Human–Tech Systems</h4>
              </div>
              <div className="text-center space-y-2">
                <Eye className="w-10 h-10 mx-auto text-primary-glow" />
                <h4 className="font-semibold">Ethical Innovation</h4>
              </div>
              <div className="text-center space-y-2">
                <Sparkles className="w-10 h-10 mx-auto text-accent" />
                <h4 className="font-semibold">Future Infrastructure</h4>
              </div>
              <div className="text-center space-y-2">
                <Brain className="w-10 h-10 mx-auto text-primary" />
                <h4 className="font-semibold">Cognitive Literacy</h4>
              </div>
              <div className="text-center space-y-2">
                <Lightbulb className="w-10 h-10 mx-auto text-primary-glow" />
                <h4 className="font-semibold">Conscious Design</h4>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Ecosystem Overview */}
      <section className="py-24 bg-gradient-to-b from-background to-secondary/30">
        <div className="container mx-auto px-6">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-center mb-16">
            The Mindsphere Ecosystem
          </h2>
          
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* App */}
            <Card className="glass-effect overflow-hidden group hover:shadow-2xl transition-all duration-500">
              <div className="p-8">
                <div className="w-14 h-14 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center mb-6">
                  <Brain className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-serif text-2xl font-bold mb-4">App</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Your personal consciousness interface. Track emotional states, nervous system regulation, 
                  and adaptive patterns through a psychology-backed design system.
                </p>
                <Link to="/app">
                  <Button variant="link" className="p-0 h-auto group-hover:translate-x-2 transition-transform">
                    Learn More →
                  </Button>
                </Link>
              </div>
            </Card>

            {/* Retreats */}
            <Card className="glass-effect overflow-hidden group hover:shadow-2xl transition-all duration-500">
              <div className="p-8">
                <div className="w-14 h-14 bg-gradient-to-br from-accent to-primary-glow rounded-xl flex items-center justify-center mb-6">
                  <Sparkles className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-serif text-2xl font-bold mb-4">Immersive Retreats</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Environments for deep nervous-system recalibration and conscious reset. 
                  From yoga and breathwork to entheogenic and flow-state experiences.
                </p>
                <Link to="/retreats">
                  <Button variant="link" className="p-0 h-auto group-hover:translate-x-2 transition-transform">
                    Learn More →
                  </Button>
                </Link>
              </div>
            </Card>

            {/* Summits */}
            <Card className="glass-effect overflow-hidden group hover:shadow-2xl transition-all duration-500">
              <div className="p-8">
                <div className="w-14 h-14 bg-gradient-to-br from-primary-glow to-primary rounded-xl flex items-center justify-center mb-6">
                  <Users className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-serif text-2xl font-bold mb-4">Mindsphere Summits</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  A convergence of thinkers, creators, and futurists. 
                  Exploring emerging technologies, ethical design, and the evolving landscape of human potential.
                </p>
                <Link to="/blog">
                  <Button variant="link" className="p-0 h-auto group-hover:translate-x-2 transition-transform">
                    Learn More →
                  </Button>
                </Link>
              </div>
            </Card>

            {/* Integration Labs */}
            <Card className="glass-effect overflow-hidden group hover:shadow-2xl transition-all duration-500">
              <div className="p-8">
                <div className="w-14 h-14 bg-gradient-to-br from-accent to-primary rounded-xl flex items-center justify-center mb-6">
                  <Activity className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-serif text-2xl font-bold mb-4">Integration Labs</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Applied exploration of frontier technologies and ideas. 
                  Participants document, test, and prototype human-tech interfaces.
                </p>
                <Link to="/blog">
                  <Button variant="link" className="p-0 h-auto group-hover:translate-x-2 transition-transform">
                    Learn More →
                  </Button>
                </Link>
              </div>
            </Card>

            {/* Futureform */}
            <Card className="glass-effect overflow-hidden group hover:shadow-2xl transition-all duration-500 md:col-span-2">
              <div className="p-8">
                <div className="w-14 h-14 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center mb-6">
                  <BookOpen className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-serif text-2xl font-bold mb-4">Futureform</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Our editorial platform exploring neurotechnology, robotics, ethics in AI, 
                  and the evolving relationship between humans and intelligent systems.
                </p>
                <Link to="/blog">
                  <Button variant="link" className="p-0 h-auto group-hover:translate-x-2 transition-transform">
                    Read Now →
                  </Button>
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Research & Documentation */}
      <section className="py-24 bg-gradient-to-b from-secondary/30 to-background">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-center mb-8">
              Research & Documentation
            </h2>
            <p className="text-lg text-center text-muted-foreground mb-16 max-w-3xl mx-auto">
              Mindsphere isn't just offering experiences—we're documenting and modeling 
              human-technology interactions through rigorous, multi-modal research.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="glass-effect rounded-xl p-6 space-y-3">
                <Eye className="w-10 h-10 text-primary" />
                <h4 className="font-serif text-xl font-semibold">XR/VR Research</h4>
                <p className="text-muted-foreground text-sm">
                  Studying presence, embodiment, and cognitive shifts in immersive environments.
                </p>
              </div>

              <div className="glass-effect rounded-xl p-6 space-y-3">
                <Activity className="w-10 h-10 text-accent" />
                <h4 className="font-serif text-xl font-semibold">EEG/BCI Integration</h4>
                <p className="text-muted-foreground text-sm">
                  Using Emotiv, Muse, and other brain-computer interfaces for real-time pattern analysis.
                </p>
              </div>

              <div className="glass-effect rounded-xl p-6 space-y-3">
                <Database className="w-10 h-10 text-primary-glow" />
                <h4 className="font-serif text-xl font-semibold">Nervous System Tracking</h4>
                <p className="text-muted-foreground text-sm">
                  Documenting polyvagal states, HRV, and autonomic regulation patterns.
                </p>
              </div>

              <div className="glass-effect rounded-xl p-6 space-y-3">
                <Lightbulb className="w-10 h-10 text-accent" />
                <h4 className="font-serif text-xl font-semibold">Ethical Design Analysis</h4>
                <p className="text-muted-foreground text-sm">
                  Evaluating AI systems, interface design, and attention architecture for psychological impact.
                </p>
              </div>

              <div className="glass-effect rounded-xl p-6 space-y-3 md:col-span-2">
                <Sparkles className="w-10 h-10 text-primary" />
                <h4 className="font-serif text-xl font-semibold">Environmental & Hydro-Architecture Prototypes</h4>
                <p className="text-muted-foreground text-sm">
                  Designing consciousness-informed spaces—testing how architecture influences cognition, 
                  social dynamics, and nervous-system states.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured from Futureform */}
      <section className="py-24 bg-gradient-to-b from-background to-secondary/30">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-12">
              <h2 className="font-serif text-4xl md:text-5xl font-bold">
                Featured from Futureform
              </h2>
              <Link to="/blog">
                <Button variant="ghost" className="hidden md:flex items-center gap-2">
                  View All <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="glass-effect overflow-hidden group hover:shadow-2xl transition-all duration-500">
                <div className="p-6 space-y-4">
                  <div className="text-xs text-primary font-semibold uppercase tracking-wider">Neurotechnology</div>
                  <h3 className="font-serif text-xl font-bold group-hover:text-primary transition-colors">
                    The Ethics of Brain-Computer Interfaces
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-3">
                    As BCIs move from research labs to consumer markets, we must examine 
                    the psychological and ethical implications of direct neural access.
                  </p>
                  <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-medium text-primary group-hover:gap-3 transition-all">
                    Read Article <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </Card>

              <Card className="glass-effect overflow-hidden group hover:shadow-2xl transition-all duration-500">
                <div className="p-6 space-y-4">
                  <div className="text-xs text-accent font-semibold uppercase tracking-wider">Emergent Systems</div>
                  <h3 className="font-serif text-xl font-bold group-hover:text-primary transition-colors">
                    Adaptive AI and Human Collaboration
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-3">
                    Moving beyond automation toward symbiotic intelligence systems 
                    that enhance rather than replace human cognitive capacity.
                  </p>
                  <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-medium text-primary group-hover:gap-3 transition-all">
                    Read Article <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </Card>

              <Card className="glass-effect overflow-hidden group hover:shadow-2xl transition-all duration-500">
                <div className="p-6 space-y-4">
                  <div className="text-xs text-primary-glow font-semibold uppercase tracking-wider">Design Ethics</div>
                  <h3 className="font-serif text-xl font-bold group-hover:text-primary transition-colors">
                    Architecture of Attention
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-3">
                    How interface design shapes consciousness—examining the hidden psychology 
                    behind every scroll, swipe, and notification.
                  </p>
                  <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-medium text-primary group-hover:gap-3 transition-all">
                    Read Article <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </Card>
            </div>

            <div className="mt-8 text-center md:hidden">
              <Link to="/blog">
                <Button variant="outline" className="rounded-full">
                  View All Articles
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      {/* Final CTA */}
      <section className="py-32 bg-gradient-to-b from-secondary/30 to-background relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/10 to-primary-glow/10" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="font-serif text-4xl md:text-6xl font-bold">
              Become Part of the Future
              <br />
              <span className="text-gradient">We're Building</span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Join a global network of researchers, designers, and consciousness explorers 
              shaping the next era of human-technology integration.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <Link to="/blog">
                <Button size="lg" className="rounded-full shadow-lg">
                  Join the Network
                </Button>
              </Link>
              <Link to="/blog">
                <Button size="lg" variant="outline" className="rounded-full">
                  Read Futureform
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}
