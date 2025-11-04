import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Sunrise, Palette, Microscope, Users } from "lucide-react";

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
            Immersive retreats and summits bridging regulation, design, and future literacy.
          </p>
        </div>
      </section>
      
      {/* Retreats Section */}
      <section className="py-24 bg-gradient-to-b from-background to-secondary/30">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-center mb-8">
              Living Laboratories
            </h2>
            <p className="text-xl text-center text-muted-foreground mb-16 max-w-3xl mx-auto">
              Our retreats are part neuroscience, part performance art, part psychological training. 
              Environments designed for deep nervous-system recalibration.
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
                      Environments for deep nervous-system recalibration and conscious reset. 
                      From yoga and breathwork to entheogenic and flow-state experiences, our retreats blend neuroscience, art, and ritual to restore presence and expand awareness.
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
                      A convergence of thinkers, creators, and futurists. 
                      Our summits merge innovation expos with conscious dialogue — exploring emerging technologies, ethical design, and the evolving landscape of human potential.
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
                      Applied exploration of frontier technologies and ideas. 
                      Labs function as experimental ecosystems where participants document, test, and prototype human-tech interfaces — bridging research with real-world application.
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>
      
      {/* Summits Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-center mb-8">
              The Mindsphere Summit
            </h2>
            <p className="text-xl text-center text-muted-foreground mb-16 max-w-3xl mx-auto">
              A convening of global thinkers, artists, scientists, and futurists to explore 
              the architecture of consciousness and the future of design.
            </p>
            
            <Card className="p-12 glass-effect border-primary/20 text-center space-y-8">
              <div className="w-20 h-20 mx-auto bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                <Users className="w-10 h-10 text-white" />
              </div>
              
              <div className="space-y-4">
                <h3 className="font-serif text-2xl font-semibold">Collective Intelligence</h3>
                <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                  The Summit brings together thought leaders across disciplines to address 
                  the most pressing questions of our time: How do we build systems that serve consciousness? 
                  What does the future of human potential look like?
                </p>
              </div>
              
              <div className="pt-6 space-y-3">
                <p className="text-sm text-muted-foreground">Featured themes include:</p>
                <div className="flex flex-wrap justify-center gap-3">
                  {["Neuroscience", "Design Thinking", "AI Ethics", "Psychedelics", "Futures Studies", "Regenerative Culture"].map((theme) => (
                    <span key={theme} className="px-4 py-2 rounded-full bg-primary/10 text-sm font-medium">
                      {theme}
                    </span>
                  ))}
                </div>
              </div>
              
              <Button size="lg" className="rounded-full shadow-lg mt-8">
                View Upcoming Experiences
              </Button>
            </Card>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}
