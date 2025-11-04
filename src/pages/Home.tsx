import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Link } from "react-router-dom";
import { Brain, Sparkles, Users, BookOpen } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-background animate-breathe" />
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />
        </div>
        
        <div className="container relative z-10 mx-auto px-6 text-center">
          <h1 className="font-serif text-6xl md:text-8xl font-bold mb-6 animate-fade-up">
            Where Awareness
            <br />
            <span className="text-gradient">Meets Evolution</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-fade-up" style={{ animationDelay: "0.2s" }}>
            A think tank for human consciousness, adaptive technology, and future design.
          </p>
          <Link to="/app">
            <Button size="lg" className="rounded-full shadow-lg animate-fade-up" style={{ animationDelay: "0.4s" }}>
              Explore the System
            </Button>
          </Link>
        </div>
      </section>
      
      {/* What Mindsphere Is */}
      <section className="py-24 bg-gradient-to-b from-background to-secondary/30">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
              A Design-Led Ecosystem
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Mindsphere merges psychology, neuroscience, and futurism into one adaptive model for human growth. 
              We study the architecture of consciousness and build systems that expand regulation, creativity, and collaboration.
            </p>
          </div>
          
          {/* System Diagram Placeholder */}
          <div className="mt-16 max-w-5xl mx-auto">
            <div className="glass-effect rounded-2xl p-12 text-center">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-3">
                  <div className="w-16 h-16 mx-auto bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                    <Brain className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold">Psychology</h3>
                  <p className="text-sm text-muted-foreground">Attachment, polyvagal theory, psychoanalysis</p>
                </div>
                <div className="space-y-3">
                  <div className="w-16 h-16 mx-auto bg-gradient-to-br from-accent to-primary-glow rounded-full flex items-center justify-center">
                    <Sparkles className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold">Technology</h3>
                  <p className="text-sm text-muted-foreground">AI, adaptive systems, human interfaces</p>
                </div>
                <div className="space-y-3">
                  <div className="w-16 h-16 mx-auto bg-gradient-to-br from-primary-glow to-primary rounded-full flex items-center justify-center">
                    <Users className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold">Futurism</h3>
                  <p className="text-sm text-muted-foreground">Design thinking, consciousness evolution</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Methodology */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
            <div className="space-y-6">
              <h2 className="font-serif text-4xl md:text-5xl font-bold leading-tight">
                Integration
                <br />
                over information.
              </h2>
            </div>
            <div className="space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                We study human patterns, build adaptive systems, and create environments that expand regulation, creativity, and collaboration.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Growth is not symptom management—it is self-actualization through conscious creation.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Ecosystem Overview */}
      <section className="py-24 bg-gradient-to-b from-background to-secondary/30">
        <div className="container mx-auto px-6">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-center mb-16">
            The Ecosystem
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            <Card className="p-8 space-y-4 glass-effect border-primary/20 hover:shadow-xl transition-all duration-500">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-serif text-2xl font-semibold">App</h3>
              <p className="text-sm text-muted-foreground">
                Adaptive human-systems interface for behavioral evolution
              </p>
              <Link to="/app">
                <Button variant="outline" size="sm" className="rounded-full">
                  Learn More
                </Button>
              </Link>
            </Card>
            
            <Card className="p-8 space-y-4 glass-effect border-primary/20 hover:shadow-xl transition-all duration-500">
              <div className="w-12 h-12 bg-gradient-to-br from-accent to-primary-glow rounded-lg flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-serif text-2xl font-semibold">Retreats</h3>
              <p className="text-sm text-muted-foreground">
                Immersive nervous-system recalibration experiences
              </p>
              <Link to="/retreats">
                <Button variant="outline" size="sm" className="rounded-full">
                  Learn More
                </Button>
              </Link>
            </Card>
            
            <Card className="p-8 space-y-4 glass-effect border-primary/20 hover:shadow-xl transition-all duration-500">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-glow to-primary rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-serif text-2xl font-semibold">Summits</h3>
              <p className="text-sm text-muted-foreground">
                Think tank for collective intelligence and future design
              </p>
              <Link to="/retreats">
                <Button variant="outline" size="sm" className="rounded-full">
                  Learn More
                </Button>
              </Link>
            </Card>
            
            <Card className="p-8 space-y-4 glass-effect border-primary/20 hover:shadow-xl transition-all duration-500">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary-glow rounded-lg flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-serif text-2xl font-semibold">Futureform</h3>
              <p className="text-sm text-muted-foreground">
                Editorial dialogue on consciousness, design, and futurism
              </p>
              <Link to="/blog">
                <Button variant="outline" size="sm" className="rounded-full">
                  Read Now
                </Button>
              </Link>
            </Card>
          </div>
        </div>
      </section>
      
      {/* Vision & Expansion */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-background" />
        <div className="container relative z-10 mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="font-serif text-4xl md:text-5xl font-bold">
              Building the Architecture of Consciousness
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              We're scaling from individuals to systems, from tools to civilizations. 
              The future requires more than innovation—it demands integration.
            </p>
            <Button size="lg" className="rounded-full shadow-lg">
              Join the Network
            </Button>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}
