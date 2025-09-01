import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import type { User } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useState } from "react";

export default function Header() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const typedUser = user as User | undefined;
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigation = [
    { name: "How It Works", href: "/how-it-works" },
    { name: "Pricing", href: "/pricing" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  const authenticatedNavigation = [
    { name: "Dashboard", href: "/dashboard" },
    { name: "Family", href: "/family" },
    { name: "Books", href: "/books" },
    { name: "Library", href: "/library" },
  ];

  return (
    <header className="bg-background/95 backdrop-blur-sm border-b border-border sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2" data-testid="link-home">
            <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
              <i className="fas fa-book-open text-primary-foreground text-sm"></i>
            </div>
            <span className="text-xl font-semibold text-foreground">StoryConnect</span>
          </Link>
          
          {/* Navigation Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {isAuthenticated ? (
              authenticatedNavigation.map((item) => (
                <Link 
                  key={item.name} 
                  href={item.href}
                  className={`transition-colors ${
                    location === item.href 
                      ? "text-primary font-medium" 
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  data-testid={`link-${item.name.toLowerCase().replace(' ', '-')}`}
                >
                  {item.name}
                </Link>
              ))
            ) : (
              navigation.map((item) => (
                <Link 
                  key={item.name} 
                  href={item.href}
                  className={`transition-colors ${
                    location === item.href 
                      ? "text-primary font-medium" 
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  data-testid={`link-${item.name.toLowerCase().replace(' ', '-')}`}
                >
                  {item.name}
                </Link>
              ))
            )}
          </div>
          
          {/* Auth Section */}
          <div className="flex items-center space-x-4">
            {isLoading ? (
              <div className="w-8 h-8 rounded-full bg-muted animate-pulse"></div>
            ) : isAuthenticated && typedUser ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-8 w-8 rounded-full p-0" data-testid="button-user-menu">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={typedUser.profileImageUrl || undefined} alt={typedUser.firstName || "User"} />
                      <AvatarFallback>
                        {typedUser.firstName ? typedUser.firstName[0].toUpperCase() : "U"}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <div className="flex items-center justify-start gap-2 p-2">
                    <div className="flex flex-col space-y-1 leading-none">
                      {typedUser.firstName && (
                        <p className="font-medium">{typedUser.firstName} {typedUser.lastName}</p>
                      )}
                      {typedUser.email && (
                        <p className="w-[200px] truncate text-sm text-muted-foreground">
                          {typedUser.email}
                        </p>
                      )}
                    </div>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard" data-testid="link-dashboard">
                      <i className="fas fa-chart-line mr-2"></i>
                      Dashboard
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/family" data-testid="link-family">
                      <i className="fas fa-users mr-2"></i>
                      Family
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/library" data-testid="link-library">
                      <i className="fas fa-book-reader mr-2"></i>
                      Library
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <a href="/api/logout" data-testid="link-logout">
                      <i className="fas fa-sign-out-alt mr-2"></i>
                      Log out
                    </a>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                <a 
                  href="/api/login" 
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="link-sign-in"
                >
                  Sign In
                </a>
                <a 
                  href="/api/login"
                  className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:opacity-90 transition-opacity"
                  data-testid="button-get-started"
                >
                  Get Started
                </a>
              </>
            )}
            
            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-muted-foreground"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              <i className="fas fa-bars"></i>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-border py-4">
            <div className="flex flex-col space-y-3">
              {(isAuthenticated ? authenticatedNavigation : navigation).map((item) => (
                <Link 
                  key={item.name}
                  href={item.href}
                  className={`px-2 py-1 transition-colors ${
                    location === item.href 
                      ? "text-primary font-medium" 
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  data-testid={`mobile-link-${item.name.toLowerCase().replace(' ', '-')}`}
                >
                  {item.name}
                </Link>
              ))}
              {!isAuthenticated && (
                <div className="pt-3 border-t border-border">
                  <a 
                    href="/api/login"
                    className="block px-2 py-1 text-muted-foreground hover:text-foreground transition-colors"
                    data-testid="mobile-link-sign-in"
                  >
                    Sign In
                  </a>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
