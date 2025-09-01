import { useAuth } from "@/hooks/useAuth";
import type { User } from "@shared/schema";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Home() {
  const { user } = useAuth();

  const typedUser = user as User | undefined;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Welcome back, {typedUser?.firstName || 'Storyteller'}!
          </h1>
          <p className="text-xl text-muted-foreground">
            Continue building your family's story library
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center space-x-2">
                <i className="fas fa-users text-primary"></i>
                <span>Family Members</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm mb-3">
                Manage your family network and add new relatives
              </p>
              <Link href="/family">
                <Button variant="outline" size="sm" data-testid="link-family-members">
                  Manage Family
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center space-x-2">
                <i className="fas fa-book text-primary"></i>
                <span>Book Catalog</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm mb-3">
                Browse and send books to your loved ones
              </p>
              <Link href="/books">
                <Button variant="outline" size="sm" data-testid="link-book-catalog">
                  Browse Books
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center space-x-2">
                <i className="fas fa-video text-primary"></i>
                <span>Story Library</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm mb-3">
                Watch recordings from your family members
              </p>
              <Link href="/library">
                <Button variant="outline" size="sm" data-testid="link-story-library">
                  View Library
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center space-x-2">
                <i className="fas fa-chart-line text-primary"></i>
                <span>Dashboard</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm mb-3">
                Track your family's storytelling activity
              </p>
              <Link href="/dashboard">
                <Button variant="outline" size="sm" data-testid="link-dashboard">
                  View Dashboard
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <div className="grid lg:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Recent Book Requests</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <i className="fas fa-book-open text-4xl text-muted-foreground mb-4"></i>
                <p className="text-muted-foreground">No book requests yet</p>
                <Link href="/books">
                  <Button className="mt-4" data-testid="button-send-first-book">
                    Send Your First Book
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Latest Recordings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <i className="fas fa-microphone text-4xl text-muted-foreground mb-4"></i>
                <p className="text-muted-foreground">No recordings yet</p>
                <p className="text-sm text-muted-foreground mt-2">
                  Send books to family members to start receiving recordings
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}
