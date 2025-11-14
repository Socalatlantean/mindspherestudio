import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Brain, Lock, LineChart, Zap, Activity, Target, Sparkles, Users, TrendingUp, ArrowRight } from "lucide-react";

export default function AppPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/5 to-background" />
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-1/3 w-[600px] h-[600px] bg-primary/20 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-1/3 right-1/3 w-[400px] h-[400px] bg-accent/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "3s" }} />
        </div>
        
        <div className="container relative z-10 mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            <h1 className="font-serif text-5xl md:text-7xl font-bold animate-fade-up">
              An Adaptive
              <br />
              <span className="text-gradient">Human-Systems Interface</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground animate-fade-up" style={{ animationDelay: "0.2s" }}>
              Where neuroscience, design, and AI converge to guide behavioral evolution.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up" style={{ animationDelay: "0.4s" }}>
              <Button size="lg" className="rounded-full shadow-lg">
                Explore the Architecture
              </Button>
              <Button size="lg" variant="outline" className="rounded-full">
                Join the Early Access List
              </Button>
            </div>
            
            {/* 3D-like visual placeholder */}
            <div className="mt-12 animate-fade-up" style={{ animationDelay: "0.6s" }}>
              <div className="glass-effect rounded-3xl p-12 max-w-2xl mx-auto">
                <div className="relative w-48 h-48 mx-auto">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-full opacity-20 animate-breathe" />
                  <div className="absolute inset-4 bg-gradient-to-br from-primary to-accent rounded-full opacity-40 animate-breathe" style={{ animationDelay: "1s" }} />
                  <div className="absolute inset-8 bg-gradient-to-br from-primary to-accent rounded-full opacity-60 animate-breathe" style={{ animationDelay: "2s" }} />
                  <div className="absolute inset-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                    <Brain className="w-16 h-16 text-white" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* What the App Is */}
      <section className="py-24 bg-gradient-to-b from-background to-secondary/30">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="font-serif text-4xl md:text-5xl font-bold">
              The Technological Core of Mindsphere
            </h2>
            <p className="text-xl text-muted-foreground">
              A closed-loop adaptive system that integrates behavioral signals, psychological profiling, 
              and system design principles to enhance regulation, self-awareness, and executive functioning.
            </p>
            <p className="text-lg text-muted-foreground">
              This is not a wellness tool—it's an adaptive intelligence interface. 
              An operating system for conscious growth.
            </p>
          </div>
        </div>
      </section>
      
      {/* The Architecture */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-center mb-8">
              The Architecture
            </h2>
            <p className="text-xl text-center text-muted-foreground mb-16 max-w-3xl mx-auto">
              System modules designed to create lasting behavioral evolution.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="p-8 space-y-4 glass-effect border-primary/20">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                  <Activity className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-serif text-2xl font-semibold">Regulation Engine</h3>
                <p className="text-muted-foreground">
                  Polyvagal cues, nervous-system literacy, and behavioral calibration 
                  to enhance self-regulation and resilience.
                </p>
              </Card>
              
              <Card className="p-8 space-y-4 glass-effect border-primary/20">
                <div className="w-12 h-12 bg-gradient-to-br from-accent to-primary-glow rounded-lg flex items-center justify-center">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-serif text-2xl font-semibold">Cognitive Mapping System</h3>
                <p className="text-muted-foreground">
                  Pattern recognition, emotional literacy, and behavioral analysis 
                  to understand your unique operating system.
                </p>
              </Card>
              
              <Card className="p-8 space-y-4 glass-effect border-primary/20">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-glow to-primary rounded-lg flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-serif text-2xl font-semibold">Adaptive Guidance Layer</h3>
                <p className="text-muted-foreground">
                  Context-aware insights and micro-interventions derived from attachment theory, 
                  relational intelligence, and design principles.
                </p>
              </Card>
              
              <Card className="p-8 space-y-4 glass-effect border-primary/20">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary-glow rounded-lg flex items-center justify-center">
                  <LineChart className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-serif text-2xl font-semibold">Feedback Loop Interface</h3>
                <p className="text-muted-foreground">
                  Tracks growth patterns and adjusts interactions through long-term modeling 
                  for continuous behavioral evolution.
                </p>
              </Card>
              
              <Card className="p-8 space-y-4 glass-effect border-primary/20 md:col-span-2">
                <div className="w-12 h-12 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-serif text-2xl font-semibold">Consciousness Metrics Dashboard</h3>
                <p className="text-muted-foreground">
                  Combines relational intelligence, vulnerability frameworks, and adaptive design 
                  to track meaningful change across emotional regulation, self-awareness, and agency.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>
      
      {/* Design Principles */}
      <section className="py-24 bg-gradient-to-b from-secondary/30 to-background">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-center mb-16">
              Design Principles
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="space-y-3">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-serif text-xl font-semibold">Integration over Information</h3>
                <p className="text-muted-foreground">
                  Focus on applied wisdom, not data overload.
                </p>
              </div>
              
              <div className="space-y-3">
                <div className="w-10 h-10 bg-gradient-to-br from-accent to-primary-glow rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-serif text-xl font-semibold">Behavioral Evolution as Design</h3>
                <p className="text-muted-foreground">
                  Growth is a function of system architecture.
                </p>
              </div>
              
              <div className="space-y-3">
                <div className="w-10 h-10 bg-gradient-to-br from-primary-glow to-primary rounded-lg flex items-center justify-center">
                  <Target className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-serif text-xl font-semibold">Utility over Identity</h3>
                <p className="text-muted-foreground">
                  Function-first design for real transformation.
                </p>
              </div>
              
              <div className="space-y-3">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-glow rounded-lg flex items-center justify-center">
                  <Activity className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-serif text-xl font-semibold">Closed-Loop Systems</h3>
                <p className="text-muted-foreground">
                  Continuous feedback for adaptive intelligence.
                </p>
              </div>
              
              <div className="space-y-3">
                <div className="w-10 h-10 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center">
                  <Lock className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-serif text-xl font-semibold">Ethical Technology</h3>
                <p className="text-muted-foreground">
                  Transparent, private, and human-centered design.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* System Use Cases */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-center mb-8">
              System Impact
            </h2>
            <p className="text-xl text-center text-muted-foreground mb-16">
              Practical applications for conscious evolution.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="p-6 glass-effect border-primary/20">
                <h3 className="font-serif text-lg font-semibold mb-2">Nervous-System Training</h3>
                <p className="text-muted-foreground text-sm">
                  Build capacity for regulation under stress and uncertainty.
                </p>
              </Card>
              
              <Card className="p-6 glass-effect border-primary/20">
                <h3 className="font-serif text-lg font-semibold mb-2">Self-Regulation for Performance</h3>
                <p className="text-muted-foreground text-sm">
                  Optimize focus, clarity, and decision-making in high-stakes environments.
                </p>
              </Card>
              
              <Card className="p-6 glass-effect border-primary/20">
                <h3 className="font-serif text-lg font-semibold mb-2">Conscious Decision-Making</h3>
                <p className="text-muted-foreground text-sm">
                  Move from reactive patterns to intentional choice architecture.
                </p>
              </Card>
              
              <Card className="p-6 glass-effect border-primary/20">
                <h3 className="font-serif text-lg font-semibold mb-2">Pattern Interruption</h3>
                <p className="text-muted-foreground text-sm">
                  Identify and break unconscious loops that limit growth and agency.
                </p>
              </Card>
              
              <Card className="p-6 glass-effect border-primary/20 md:col-span-2">
                <h3 className="font-serif text-lg font-semibold mb-2">Increased Clarity & Agency</h3>
                <p className="text-muted-foreground text-sm">
                  Reduce noise, reactivity, and unconscious patterning to access deeper awareness and intentional action.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>
      
      {/* Designed for the Future */}
      <section className="py-24 bg-gradient-to-b from-background to-secondary/30">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="font-serif text-4xl md:text-5xl font-bold">
              Designed for the Future
            </h2>
            <p className="text-xl text-muted-foreground">
              The Mindsphere App is the technological anchor of a larger research ecosystem—
              connecting retreats, summits, labs, and Futureform into a unified platform for 
              adaptive intelligence.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12 text-left">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center flex-shrink-0">
                    <Users className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold">Integrated Ecosystem</h3>
                </div>
                <p className="text-muted-foreground text-sm pl-11">
                  Works in tandem with retreats, summits, and integration labs.
                </p>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-accent to-primary-glow rounded-full flex items-center justify-center flex-shrink-0">
                    <LineChart className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold">Research-Grade Data</h3>
                </div>
                <p className="text-muted-foreground text-sm pl-11">
                  Generates anonymized pattern data to advance consciousness research.
                </p>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-primary-glow to-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <Target className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold">Real-World Integration</h3>
                </div>
                <p className="text-muted-foreground text-sm pl-11">
                  Helps users integrate insights into daily life and professional contexts.
                </p>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-primary to-primary-glow rounded-full flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold">Future Platform Foundation</h3>
                </div>
                <p className="text-muted-foreground text-sm pl-11">
                  Sets the groundwork for next-generation adaptive intelligence systems.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Final CTA */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <Card className="p-12 glass-effect border-primary/20 text-center space-y-6">
              <h2 className="font-serif text-3xl md:text-4xl font-bold">
                Begin Your Adaptive Evolution
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Join the early access list to be part of the next generation of human-systems interfaces.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="rounded-full shadow-lg">
                  Request Access
                </Button>
                <Button size="lg" variant="outline" className="rounded-full">
                  Explore Mindsphere Ecosystem <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}
