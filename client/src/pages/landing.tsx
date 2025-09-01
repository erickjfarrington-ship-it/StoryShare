import Header from "@/components/header";
import Footer from "@/components/footer";
import HeroSection from "@/components/hero-section";
import FeaturesSection from "@/components/features-section";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <FeaturesSection />
      
      {/* Family Gallery Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Creating Memories<br />
              <span className="text-primary">Across Generations</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              See how families are staying connected through the joy of shared storytelling
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <img 
                src="https://images.unsplash.com/photo-1551836022-8b2858c9c69b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400" 
                alt="Family reading together" 
                className="w-full h-48 object-cover" 
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-card-foreground mb-2">Bedtime Magic</h3>
                <p className="text-muted-foreground">Creating special moments every night with stories from loved ones.</p>
              </div>
            </div>
            
            <div className="bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <img 
                src="https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400" 
                alt="Grandmother with children" 
                className="w-full h-48 object-cover" 
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-card-foreground mb-2">Grandma's Voice</h3>
                <p className="text-muted-foreground">Preserving the wisdom and warmth of grandparents' storytelling.</p>
              </div>
            </div>
            
            <div className="bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400" 
                alt="Cozy reading space" 
                className="w-full h-48 object-cover" 
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-card-foreground mb-2">Perfect Stories</h3>
                <p className="text-muted-foreground">Building a library of treasured family voices and stories.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sign Up Section */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-card rounded-3xl shadow-2xl p-8 md:p-12">
            <div className="text-center">
              <h2 className="text-4xl lg:text-5xl font-bold text-card-foreground mb-6">
                Start Your<br />
                <span className="text-primary">Story Journey</span>
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Join families creating lasting memories through the power of storytelling
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="/api/login"
                  className="bg-primary text-primary-foreground px-8 py-4 rounded-xl font-semibold hover:opacity-90 transition-opacity inline-flex items-center justify-center space-x-2"
                  data-testid="button-get-started"
                >
                  <i className="fas fa-magic"></i>
                  <span>Create Your Story Library</span>
                </a>
                <a 
                  href="#how-it-works"
                  className="bg-secondary text-secondary-foreground px-8 py-4 rounded-xl font-semibold hover:bg-secondary/80 transition-colors inline-flex items-center justify-center space-x-2"
                  data-testid="link-learn-more"
                >
                  <i className="fas fa-info-circle"></i>
                  <span>Learn How It Works</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
