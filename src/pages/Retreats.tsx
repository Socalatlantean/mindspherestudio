import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Sunrise, Palette, Microscope, Users, Camera, Network, Lightbulb, ArrowRight, Layers, Database } from "lucide-react";

export default function Retreats() {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden pt-20">
        {/* Big Sur Background */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80" 
            alt="Big Sur coastline" 
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Overlays for readability and aesthetic blend */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background/80" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/5 to-transparent" />
        
        {/* Glass effect overlay */}
        <div className="absolute inset-0 backdrop-blur-[2px]" />
        
        <div className="container relative z-10 mx-auto px-6 text-center">
          <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 animate-fade-up drop-shadow-2xl">
            Reset the System.
            <br />
            <span className="text-gradient">Expand the Map.</span>
          </h1>
          <p className="text-xl md:text-2xl text-foreground/90 mb-8 max-w-3xl mx-auto animate-fade-up drop-shadow-lg" style={{ animationDelay: "0.2s" }}>
            Immersive retreats and summits bridging regulation, design, technology, and future literacy.
          </p>
          <div className="flex flex-wrap gap-4 justify-center animate-fade-up" style={{ animationDelay: "0.4s" }}>
            <Button size="lg" className="rounded-full shadow-lg">
              Explore Retreats
            </Button>
            <Button size="lg" variant="outline" className="rounded-full shadow-lg">
              Join the Field Labs
            </Button>
          </div>
        </div>
      </section>
      
      {/* Reframing Retreats Section */}
      <section className="py-24 bg-gradient-to-b from-background to-secondary/30">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-center mb-8">
              Living Laboratories
            </h2>
            <p className="text-xl text-center text-muted-foreground mb-8 max-w-3xl mx-auto">
              Mindsphere retreats are not wellness getaways — they're applied human-technology evolution environments.
            </p>
            <p className="text-lg text-center text-muted-foreground mb-16 max-w-3xl mx-auto">
              Our retreats combine neuroscience, performance art, adaptive design, and psychological training. 
              They function as <span className="text-primary font-semibold">documentation missions</span> where environments, technologies, rituals, and systems are recorded to build virtual and hybrid spaces for the future. 
              These living laboratories generate insights for Mindsphere's app, think tank, and Futureform journal.
            </p>
            
            <div className="space-y-8">
              <Card className="p-10 glass-effect border-primary/20 hover:shadow-xl transition-all duration-500">
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center flex-shrink-0">
                    <Sunrise className="w-8 h-8 text-white" />
                  </div>
                  <div className="space-y-3">
                    <h3 className="font-serif text-2xl font-semibold">Immersive Retreats</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Nervous-system recalibration and conscious reset environments. 
                      Blends yoga, breathwork, somatic practices, entheogenic-style experiences, and ritual design to restore presence and deepen self-contact.
                    </p>
                  </div>
                </div>
              </Card>
              
              <Card className="p-10 glass-effect border-primary/20 hover:shadow-xl transition-all duration-500">
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-accent to-primary-glow rounded-lg flex items-center justify-center flex-shrink-0">
                    <Palette className="w-8 h-8 text-white" />
                  </div>
                  <div className="space-y-3">
                    <h3 className="font-serif text-2xl font-semibold">Mindsphere Summits</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      A convergence of thinkers, creators, technologists, and futurists. 
                      Combines innovation expos, ethical design conversations, live demonstrations, and future forecasting.
                    </p>
                  </div>
                </div>
              </Card>
              
              <Card className="p-10 glass-effect border-primary/20 hover:shadow-xl transition-all duration-500">
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-glow to-primary rounded-lg flex items-center justify-center flex-shrink-0">
                    <Microscope className="w-8 h-8 text-white" />
                  </div>
                  <div className="space-y-3">
                    <h3 className="font-serif text-2xl font-semibold">Integration Labs</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Applied exploration of frontier technologies and behavioral systems. 
                      Participants test, document, and analyze real-world tools — from robotics and wearables to cognitive interfaces — generating data for virtual re-creation and system mapping.
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>
      
      {/* Documentation & Virtual Spaces Section */}
      <section className="py-24 bg-gradient-to-b from-secondary/20 to-background">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-center mb-8">
              Documentation Missions
            </h2>
            <p className="text-xl text-center text-muted-foreground mb-16 max-w-3xl mx-auto">
              Mindsphere retreats function as <span className="text-primary font-semibold">documentation missions</span> — capturing environments, rituals, and technologies to build the future of virtual and hybrid spaces.
            </p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="p-8 glass-effect border-primary/20 hover:shadow-xl transition-all duration-500">
                <div className="flex items-start gap-4">
                  <Camera className="w-8 h-8 text-primary flex-shrink-0" />
                  <div className="space-y-2">
                    <h4 className="font-semibold text-lg">Spatial Documentation</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      Capture environments (audio, visual, spatial) for future virtual retreats and digital twins of ecosystems and rituals.
                    </p>
                  </div>
                </div>
              </Card>
              
              <Card className="p-8 glass-effect border-primary/20 hover:shadow-xl transition-all duration-500">
                <div className="flex items-start gap-4">
                  <Layers className="w-8 h-8 text-primary flex-shrink-0" />
                  <div className="space-y-2">
                    <h4 className="font-semibold text-lg">XR/VR Prototyping</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      Experiment with VR/AR prototypes and spatial computing tools to pioneer next-generation immersive experiences.
                    </p>
                  </div>
                </div>
              </Card>
              
              <Card className="p-8 glass-effect border-primary/20 hover:shadow-xl transition-all duration-500">
                <div className="flex items-start gap-4">
                  <Database className="w-8 h-8 text-primary flex-shrink-0" />
                  <div className="space-y-2">
                    <h4 className="font-semibold text-lg">Systems Mapping</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      Train participants in future literacy and systems thinking while generating anonymized pattern data for research.
                    </p>
                  </div>
                </div>
              </Card>
              
              <Card className="p-8 glass-effect border-primary/20 hover:shadow-xl transition-all duration-500">
                <div className="flex items-start gap-4">
                  <Network className="w-8 h-8 text-primary flex-shrink-0" />
                  <div className="space-y-2">
                    <h4 className="font-semibold text-lg">Adaptive Integration</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      Translate in-person insights into Mindsphere's adaptive app and think tank models.
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>
      
      {/* Living Laboratories Philosophy Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-center mb-8">
              Philosophy
            </h2>
            <p className="text-xl text-center text-muted-foreground mb-16 max-w-3xl mx-auto">
              Our retreats are grounded in conscious design principles and embodied intelligence.
            </p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: "Regulation Before Cognition", desc: "Nervous-system calibration precedes cognitive processing" },
                { title: "Conscious Interruption", desc: "Self-awareness through pattern recognition and behavioral shifts" },
                { title: "Collaborative Intelligence", desc: "Collective wisdom over individual expertise" },
                { title: "Ethical Technology", desc: "Human-centered design and transparent systems" },
                { title: "Embodied Design", desc: "Sensory environment engineering for optimal states" },
                { title: "First-World Prototyping", desc: "Documentation as a tool for civilization design (solarpunk aligned)" }
              ].map((principle) => (
                <Card key={principle.title} className="p-6 glass-effect border-primary/20 hover:shadow-xl transition-all duration-500">
                  <div className="flex items-start gap-3">
                    <Lightbulb className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                    <div className="space-y-2">
                      <h4 className="font-semibold">{principle.title}</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">{principle.desc}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
      
      {/* Ecosystem Integration Section */}
      <section className="py-24 bg-gradient-to-b from-background to-secondary/30">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-center mb-8">
              Feeding the Ecosystem
            </h2>
            <p className="text-xl text-center text-muted-foreground mb-16 max-w-3xl mx-auto">
              Every retreat, summit, and lab feeds directly into Mindsphere's research and development ecosystem.
            </p>
            
            <Card className="p-10 glass-effect border-primary/20">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <ArrowRight className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold mb-1">Retreat insights → Futureform Journal</p>
                    <p className="text-sm text-muted-foreground">Deep-dive articles on consciousness, technology, and systems design</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <ArrowRight className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold mb-1">Lab experiments → Mindsphere App</p>
                    <p className="text-sm text-muted-foreground">Real-world behavioral data informing adaptive intelligence systems</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <ArrowRight className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold mb-1">Summit discussions → Think Tank Repository</p>
                    <p className="text-sm text-muted-foreground">Collective intelligence captured and synthesized for future reference</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <ArrowRight className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold mb-1">Documentation → Virtual Spaces & Training</p>
                    <p className="text-sm text-muted-foreground">Building the foundation for XR/VR experiences and remote integration</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <ArrowRight className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold mb-1">All data → Adaptive Systems Research</p>
                    <p className="text-sm text-muted-foreground">Anonymized patterns informing the future of human-technology integration</p>
                  </div>
                </div>
              </div>
            </Card>
            
            <p className="text-center text-muted-foreground mt-10 max-w-2xl mx-auto">
              This positions Mindsphere as a think tank with physical, digital, and hybrid outputs — where every experience contributes to a larger vision of conscious evolution.
            </p>
          </div>
        </div>
      </section>
      
      {/* Final CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
              Enter the Living Laboratories
            </h2>
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              Join us in exploring the intersection of consciousness, technology, and future design.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button size="lg" className="rounded-full shadow-lg">
                Explore Retreat Types
              </Button>
              <Button size="lg" variant="outline" className="rounded-full shadow-lg">
                Join a Documentation Mission
              </Button>
              <Button size="lg" variant="secondary" className="rounded-full shadow-lg">
                Get Early Access
              </Button>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}
