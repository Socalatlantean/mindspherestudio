import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Search, BookOpen, Brain, Cpu, Users, Lightbulb, ArrowRight, FileText, X } from "lucide-react";
const blogPosts = [{
  id: 1,
  title: "The Architecture of Awareness",
  category: "Psychology",
  excerpt: "How consciousness emerges through the interplay of regulation, attachment, and neural patterning.",
  image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80"
}, {
  id: 2,
  title: "Designing for Consciousness",
  category: "Design",
  excerpt: "The intersection of human-centered design and nervous system science.",
  image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80"
}, {
  id: 3,
  title: "The Future of Adaptive Systems",
  category: "Futurism",
  excerpt: "How AI and psychology converge to create truly intelligent interfaces.",
  image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=80"
}, {
  id: 4,
  title: "Polyvagal Theory in Practice",
  category: "Psychology",
  excerpt: "Understanding the autonomic ladder and its role in human connection.",
  image: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=800&q=80"
}, {
  id: 5,
  title: "Biophilic Design Principles",
  category: "Design",
  excerpt: "Creating spaces that mirror natural regulation patterns.",
  image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80"
}, {
  id: 6,
  title: "The Enneagram as Operating System",
  category: "Insights",
  excerpt: "Personality typology meets behavioral architecture.",
  image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800&q=80"
}];
const categoryGroups = {
  "Mind & Behavior": ["Psychology", "Behavioral Science", "Aesthetics of Consciousness", "Human Systems", "Environmental Intelligence"],
  "Technology & Interfaces": ["Robotics", "Neurotechnology", "Wearables", "Augmented Reality", "Biotechnical", "Hydro-Architectures"],
  "Society & Design": ["Culture", "Insights", "Ethics", "Futurism", "Design"]
};

const archivePoints = [
  "Summaries from Integration Labs",
  "Field reports from retreats",
  "Systems diagrams and conceptual models",
  "Tech reviews from robotics, XR, neurotech, wearables",
  "Ethical frameworks and governance reflections",
  "Psychological and behavioral insights",
  "Interviews with innovators, thinkers, and designers",
  "Solar-punk forecasts and long-term civilization scenarios"
];
export default function Blog() {
  const [selectedPost, setSelectedPost] = useState<typeof blogPosts[0] | null>(null);
  
  return <div className="min-h-screen">
      <Navigation />
      
      {/* Article Dialog */}
      <Dialog open={!!selectedPost} onOpenChange={(open) => !open && setSelectedPost(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          {selectedPost && (
            <>
              <DialogHeader>
                <div className="space-y-4">
                  <span className="text-primary font-medium text-sm uppercase tracking-wide">
                    {selectedPost.category}
                  </span>
                  <DialogTitle className="font-serif text-3xl font-bold">
                    {selectedPost.title}
                  </DialogTitle>
                </div>
              </DialogHeader>
              <div className="space-y-6 mt-6">
                <img 
                  src={selectedPost.image} 
                  alt={selectedPost.title}
                  className="w-full h-64 object-cover rounded-lg"
                />
                <DialogDescription className="text-lg text-foreground/90 leading-relaxed">
                  {selectedPost.excerpt}
                </DialogDescription>
                <div className="prose prose-lg max-w-none text-foreground/80">
                  <p>
                    This article explores the intersection of consciousness, technology, and human potential. 
                    Through rigorous analysis and systems thinking, we examine how emerging patterns in 
                    behavioral science, adaptive design, and relational intelligence converge to shape 
                    our collective future.
                  </p>
                  <p>
                    Drawing from polyvagal theory, nervous system science, and ethical technology frameworks, 
                    this piece offers insights into how we can architect more conscious, compassionate, and 
                    technologically fluent societies.
                  </p>
                  <p>
                    The future is not predetermined—it is designed. Through intentional integration of 
                    emotional literacy, systems awareness, and adaptive intelligence, we can create 
                    pathways toward a more evolved civilization.
                  </p>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
      
      {/* Hero Statement */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-secondary/30 to-background">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="font-serif text-5xl md:text-6xl font-bold">
              <span className="text-gradient">Futureform</span>
            </h1>
            <p className="text-xl text-foreground/90 max-w-3xl mx-auto">
              Exploring emerging intelligence, design, and technology to architect a more conscious future.
            </p>
            
            {/* Search */}
            <div className="relative max-w-xl mx-auto mt-8">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input placeholder="Search articles, insights, and research..." className="pl-12 py-6 rounded-full" />
            </div>
          </div>
        </div>
      </section>

      {/* What Futureform Is */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
              <BookOpen className="w-8 h-8 text-primary" />
            </div>
            <p className="text-lg text-foreground/80 leading-relaxed">
              <strong className="text-foreground">Futureform is the editorial arm of Mindsphere.</strong> It blends psychology, neuroscience, relational intelligence, and design thinking to track emerging technologies, robotics, AI, wearables, energy shifts, ecological design, and governance evolution. We analyze societal patterns and emotional/behavioral dynamics through a future-intelligent lens, publishing initiatives, essays, documentation reports, and cultural commentary that bridge MIT Technology Review, Aeon, and MoMA R&D—infused with the emotional literacy of Brené Brown and relational clarity of Esther Perel.
            </p>
          </div>
        </div>
      </section>
      
      {/* Topic Categories */}
      <section className="py-16 bg-gradient-to-b from-background to-secondary/20">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-serif font-bold text-center mb-12">
              Explore by Category
            </h2>
            
            <div className="space-y-8">
              {Object.entries(categoryGroups).map(([groupName, categories]) => (
                <div key={groupName} className="space-y-4">
                  <h3 className="text-xl font-semibold text-primary flex items-center gap-2">
                    {groupName === "Mind & Behavior" && <Brain className="w-5 h-5" />}
                    {groupName === "Technology & Interfaces" && <Cpu className="w-5 h-5" />}
                    {groupName === "Society & Design" && <Users className="w-5 h-5" />}
                    {groupName}
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {categories.map(category => (
                      <Button 
                        key={category} 
                        variant="outline" 
                        size="sm" 
                        className="rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"
                      >
                        {category}
                      </Button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      
      {/* Featured Spotlight */}
      <section className="py-16 bg-gradient-to-b from-secondary/20 to-background">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-serif font-bold mb-2">Featured Spotlight</h2>
              <p className="text-muted-foreground">High-impact pieces defining Mindsphere's positioning</p>
            </div>
            
            <Card className="overflow-hidden glass-effect border-primary/20 hover:shadow-2xl transition-all duration-500">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                <div className="relative h-64 md:h-auto">
                  <img src={blogPosts[0].image} alt={blogPosts[0].title} className="w-full h-full object-cover" />
                  <div className="absolute top-4 left-4">
                    <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                      Featured
                    </span>
                  </div>
                </div>
                <div className="p-8 flex flex-col justify-center space-y-4">
                  <span className="text-primary font-medium text-sm uppercase tracking-wide">
                    {blogPosts[0].category}
                  </span>
                  <h3 className="font-serif text-3xl font-bold">{blogPosts[0].title}</h3>
                  <p className="text-muted-foreground text-lg">{blogPosts[0].excerpt}</p>
                  <Button className="w-fit group" onClick={() => setSelectedPost(blogPosts[0])}>
                    Read Article
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>
      
      {/* Futureform as Think-Tank Archive */}
      <section className="py-16 bg-gradient-to-b from-background to-secondary/30">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <FileText className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-3xl font-serif font-bold">
                The Intellectual Backbone
              </h2>
              <p className="text-lg text-foreground/80 max-w-3xl mx-auto">
                Futureform captures, documents, and translates Mindsphere's experiments into public insight.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
              {archivePoints.map((point, index) => (
                <div key={index} className="flex items-start gap-3 p-4 rounded-lg bg-background/50 backdrop-blur-sm border border-border/50">
                  <ArrowRight className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground/90">{point}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Recent Articles */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-serif font-bold mb-8">Recent Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.slice(1).map(post => (
                <Card key={post.id} className="overflow-hidden glass-effect hover:shadow-xl transition-all duration-300 group">
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={post.image} 
                      alt={post.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                  </div>
                  <div className="p-6 space-y-3">
                    <span className="text-primary font-medium text-sm uppercase tracking-wide">
                      {post.category}
                    </span>
                    <h3 className="font-serif text-xl font-bold">{post.title}</h3>
                    <p className="text-muted-foreground">{post.excerpt}</p>
                    <Button 
                      variant="ghost" 
                      className="p-0 h-auto font-medium text-primary hover:text-primary/80"
                      onClick={() => setSelectedPost(post)}
                    >
                      Read More →
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* The Futureform Philosophy */}
      <section className="py-16 bg-gradient-to-b from-background to-secondary/30">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
              <Lightbulb className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-3xl font-serif font-bold">The Futureform Philosophy</h2>
            <p className="text-xl font-serif italic text-primary">
              Design is the mind's architecture. Awareness is its operating system.
            </p>
            <div className="text-left space-y-4 text-foreground/80 max-w-3xl mx-auto">
              <p>
                Mindsphere approaches knowledge through adaptive psychology, where emotional literacy and shame resilience are considered fundamental components of intelligence.
              </p>
              <p>
                Relational intelligence informs every framework. Systems thinking guides all predictions and analysis. Ethics and design are inseparable.
              </p>
              <p>
                Our goal is to shape a first-world, solar-punk civilization based on clarity, compassion, and technological fluency.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-b from-secondary/30 to-background">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-4xl md:text-5xl font-serif font-bold">
              Stay Ahead of the Future
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Join us in exploring the intersection of consciousness, technology, and human potential.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="group">
                Read the Latest
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline">
                Explore Categories
              </Button>
              <Button size="lg" variant="outline">
                Join the Network
              </Button>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>;
}