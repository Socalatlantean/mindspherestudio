import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Brain, Lock, LineChart, Zap } from "lucide-react";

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
            
            {/* 3D-like visual placeholder */}
            <div className="mt-12 animate-fade-up" style={{ animationDelay: "0.4s" }}>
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
      
      {/* Architecture */}
      <section className="py-24 bg-gradient-to-b from-background to-secondary/30">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-center mb-8">
              The Architecture
            </h2>
            <p className="text-xl text-center text-muted-foreground mb-16 max-w-3xl mx-auto">
              The app operates as a closed-loop feedback system between your behavior, 
              emotional regulation, and growth trajectory.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="p-8 space-y-4 glass-effect border-primary/20">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-serif text-2xl font-semibold">Adaptive Profiles</h3>
                <p className="text-muted-foreground">
                  Builds comprehensive understanding using psychometrics, attachment theory, 
                  and Enneagram data to map your unique behavioral patterns.
                </p>
              </Card>
              
              <Card className="p-8 space-y-4 glass-effect border-primary/20">
                <div className="w-12 h-12 bg-gradient-to-br from-accent to-primary-glow rounded-lg flex items-center justify-center">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-serif text-2xl font-semibold">Emotional Calibration</h3>
                <p className="text-muted-foreground">
                  Guided exercises and micro-challenges calibrate your nervous system 
                  for optimal regulation and resilience.
                </p>
              </Card>
              
              <Card className="p-8 space-y-4 glass-effect border-primary/20">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-glow to-primary rounded-lg flex items-center justify-center">
                  <LineChart className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-serif text-2xl font-semibold">Behavioral Loops</h3>
                <p className="text-muted-foreground">
                  Tracks patterns and generates precision-based insights to help you 
                  break unconscious cycles and create new pathways.
                </p>
              </Card>
              
              <Card className="p-8 space-y-4 glass-effect border-primary/20">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary-glow rounded-lg flex items-center justify-center">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-serif text-2xl font-semibold">Personal Operating System</h3>
                <p className="text-muted-foreground">
                  Activates a daily flow state through personalized rituals, 
                  reminders, and adaptive guidance.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>
      
      {/* Privacy & Integrity */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <Card className="p-12 glass-effect border-primary/20 text-center space-y-6">
              <div className="w-16 h-16 mx-auto bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                <Lock className="w-8 h-8 text-white" />
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold">
                Privacy & Integrity
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Your data is encrypted, private, and decentralized—stored for growth, never for sale. 
                We believe consciousness evolution requires trust.
              </p>
              <Button size="lg" className="rounded-full shadow-lg">
                Request Beta Access
              </Button>
            </Card>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}
