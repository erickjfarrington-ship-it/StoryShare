import Header from "@/components/header";
import Footer from "@/components/footer";
import FeaturesSection from "@/components/features-section";

export default function HowItWorks() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6">
            How StoryConnect Works
          </h1>
          <p className="text-xl text-white/90 leading-relaxed">
            Discover how easy it is to create lasting memories and strengthen family bonds through the power of storytelling
          </p>
        </div>
      </section>

      <FeaturesSection />

      {/* Process Steps */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-6">
              The <span className="text-primary">StoryConnect Process</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              From book selection to treasured recordings in just a few simple steps
            </p>
          </div>

          <div className="space-y-12">
            {/* Step 1 */}
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white font-bold text-2xl">
                  1
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-foreground mb-3">Choose Your Book</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Browse our carefully curated collection of children's books, perfect for all ages. 
                  Select the stories that will spark imagination and create meaningful connections.
                </p>
              </div>
              <div className="flex-shrink-0">
                <img 
                  src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300" 
                  alt="Book selection" 
                  className="w-64 h-48 object-cover rounded-lg shadow-lg"
                />
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col md:flex-row-reverse items-center gap-8">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white font-bold text-2xl">
                  2
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-foreground mb-3">Send to Family</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We'll ship the physical book directly to your chosen family member anywhere in the country. 
                  Include a personal note to make it extra special.
                </p>
              </div>
              <div className="flex-shrink-0">
                <img 
                  src="https://images.unsplash.com/photo-1586952518485-11b180e92764?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300" 
                  alt="Package delivery" 
                  className="w-64 h-48 object-cover rounded-lg shadow-lg"
                />
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white font-bold text-2xl">
                  3
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-foreground mb-3">Record the Story</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Your family member reads the book aloud and records it using our simple recording tools. 
                  They can add their own personal touches and expressions.
                </p>
              </div>
              <div className="flex-shrink-0">
                <img 
                  src="https://images.unsplash.com/photo-1589903308904-1010c2294adc?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300" 
                  alt="Recording session" 
                  className="w-64 h-48 object-cover rounded-lg shadow-lg"
                />
              </div>
            </div>

            {/* Step 4 */}
            <div className="flex flex-col md:flex-row-reverse items-center gap-8">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white font-bold text-2xl">
                  4
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-foreground mb-3">Enjoy Forever</h3>
                <p className="text-muted-foreground leading-relaxed">
                  The recording is automatically added to your family's private library. 
                  Access it anytime for bedtime stories, quiet moments, or whenever you need that special connection.
                </p>
              </div>
              <div className="flex-shrink-0">
                <img 
                  src="https://images.unsplash.com/photo-1609220136736-443140cffec6?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300" 
                  alt="Family enjoying stories" 
                  className="w-64 h-48 object-cover rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-foreground mb-6">
            Ready to Start Your <span className="text-primary">Story Journey?</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join thousands of families creating lasting memories through storytelling
          </p>
          <a 
            href="/api/login"
            className="bg-primary text-primary-foreground px-8 py-4 rounded-xl font-semibold hover:opacity-90 transition-opacity inline-flex items-center space-x-2 text-lg"
            data-testid="button-get-started-cta"
          >
            <i className="fas fa-magic"></i>
            <span>Get Started Today</span>
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
