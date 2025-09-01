export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary to-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-white">
            <div className="flex items-center space-x-2 mb-6">
              <i className="fas fa-heart text-white/80"></i>
              <span className="text-white/80 font-medium">Family Stories</span>
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Bedtime Stories<br />
              That<br />
              <span className="text-orange-200">Bridge Generations</span>
            </h1>
            
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              Send children's books to your loved ones, and receive beautiful recordings of them reading aloud. Create a magical library of family voices that your children will treasure forever.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <a
                href="/api/login"
                className="bg-white text-primary px-8 py-4 rounded-xl font-semibold hover:bg-gray-50 transition-colors flex items-center justify-center space-x-2"
                data-testid="button-start-library"
              >
                <i className="fas fa-book"></i>
                <span>Start Your Story Library</span>
              </a>
              <a
                href="#how-it-works"
                className="bg-white/20 text-white px-8 py-4 rounded-xl font-semibold hover:bg-white/30 transition-colors backdrop-blur-sm flex items-center justify-center space-x-2"
                data-testid="button-learn-how"
              >
                <i className="fas fa-user"></i>
                <span>Learn How It Works</span>
              </a>
            </div>
            
            {/* Features */}
            <div className="flex flex-wrap gap-6 text-white/90">
              <div className="flex items-center space-x-2">
                <i className="fas fa-check-circle text-white"></i>
                <span>Free to start</span>
              </div>
              <div className="flex items-center space-x-2">
                <i className="fas fa-users text-white"></i>
                <span>Family-focused</span>
              </div>
              <div className="flex items-center space-x-2">
                <i className="fas fa-infinity text-white"></i>
                <span>Unlimited recordings</span>
              </div>
            </div>
          </div>
          
          {/* Right Image */}
          <div className="relative">
            <img 
              src="/attached_assets/Screenshot 2025-09-01 at 8.23.55 AM_1756740271862.png" 
              alt="Family reading together - grandmother with children" 
              className="rounded-2xl shadow-2xl w-full h-auto" 
            />
          </div>
        </div>
      </div>
    </section>
  );
}
