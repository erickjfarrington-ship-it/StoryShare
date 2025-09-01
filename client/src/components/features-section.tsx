export default function FeaturesSection() {
  return (
    <section id="how-it-works" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Simple Steps to Create<br />
            <span className="text-primary">Lasting Memories</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our platform makes it easy to connect your family through the power of storytelling, creating a digital treasure trove of voices and memories.
          </p>
        </div>
        
        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Send Books */}
          <div className="bg-card p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mb-6">
              <i className="fas fa-gift text-primary-foreground text-2xl"></i>
            </div>
            <h3 className="text-2xl font-bold text-card-foreground mb-4">Send Books to Family</h3>
            <p className="text-muted-foreground leading-relaxed">
              Choose from our curated collection of children's books and send them to grandparents, aunts, uncles, and other loved ones.
            </p>
          </div>
          
          {/* Record Sessions */}
          <div className="bg-card p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mb-6">
              <i className="fas fa-video text-primary-foreground text-2xl"></i>
            </div>
            <h3 className="text-2xl font-bold text-card-foreground mb-4">Record Reading Sessions</h3>
            <p className="text-muted-foreground leading-relaxed">
              Family members record themselves reading the books aloud, creating personal, heartfelt storytelling experiences.
            </p>
          </div>
          
          {/* Build Library */}
          <div className="bg-card p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mb-6">
              <i className="fas fa-books text-primary-foreground text-2xl"></i>
            </div>
            <h3 className="text-2xl font-bold text-card-foreground mb-4">Build Your Story Library</h3>
            <p className="text-muted-foreground leading-relaxed">
              All recordings are safely stored in your family's private library, accessible anytime for bedtime stories or quiet moments.
            </p>
          </div>
          
          {/* Connect Distance */}
          <div className="bg-card p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mb-6">
              <i className="fas fa-heart text-primary-foreground text-2xl"></i>
            </div>
            <h3 className="text-2xl font-bold text-card-foreground mb-4">Connect Across Distance</h3>
            <p className="text-muted-foreground leading-relaxed">
              Bridge the gap between generations and geographic distances through the timeless magic of storytelling.
            </p>
          </div>
          
          {/* Family Platform */}
          <div className="bg-card p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mb-6">
              <i className="fas fa-users text-primary-foreground text-2xl"></i>
            </div>
            <h3 className="text-2xl font-bold text-card-foreground mb-4">Family-Centered Platform</h3>
            <p className="text-muted-foreground leading-relaxed">
              Designed specifically for families, with privacy and safety as our top priorities for your precious memories.
            </p>
          </div>
          
          {/* Quality Content */}
          <div className="bg-card p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mb-6">
              <i className="fas fa-star text-primary-foreground text-2xl"></i>
            </div>
            <h3 className="text-2xl font-bold text-card-foreground mb-4">Quality Content</h3>
            <p className="text-muted-foreground leading-relaxed">
              Carefully selected children's books that spark imagination and create meaningful reading experiences.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
