import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { Recording } from "@shared/schema";

export default function Library() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();

  // Redirect to home if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

  const { data: recordings, isLoading: recordingsLoading } = useQuery<Recording[]>({
    queryKey: ["/api/recordings"],
    retry: false,
  });

  const formatDuration = (seconds: number) => {
    if (!seconds) return "Duration unknown";
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  if (!isAuthenticated || isLoading) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Story Library</h1>
          <p className="text-xl text-muted-foreground">
            Your collection of family recordings and cherished stories
          </p>
        </div>

        {recordingsLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="h-64 animate-pulse">
                <CardContent className="p-6">
                  <Skeleton className="h-32 w-full mb-4 rounded" />
                  <Skeleton className="h-4 w-3/4 mb-2" />
                  <Skeleton className="h-3 w-1/2 mb-4" />
                  <Skeleton className="h-10 w-full" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : recordings && recordings.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recordings.map((recording) => (
              <Card key={recording.id} className="hover:shadow-lg transition-shadow">
                <div className="aspect-[16/9] relative overflow-hidden rounded-t-lg bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                  {recording.thumbnailUrl ? (
                    <img 
                      src={recording.thumbnailUrl} 
                      alt={recording.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="text-center">
                      <i className="fas fa-play-circle text-6xl text-primary/60 mb-2"></i>
                      <p className="text-sm text-muted-foreground">Audio Recording</p>
                    </div>
                  )}
                </div>
                <CardHeader className="pb-3">
                  <CardTitle className="line-clamp-2">{recording.title}</CardTitle>
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <span className="flex items-center space-x-1">
                      <i className="fas fa-clock"></i>
                      <span>{formatDuration(recording.duration || 0)}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <i className="fas fa-calendar"></i>
                      <span>{new Date(recording.createdAt || new Date()).toLocaleDateString()}</span>
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  {recording.transcription && (
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                      {recording.transcription}
                    </p>
                  )}
                  
                  <div className="space-y-2">
                    <Button 
                      className="w-full"
                      onClick={() => {
                        // Open audio file in new tab
                        window.open(recording.fileUrl, '_blank');
                      }}
                      data-testid={`button-play-${recording.id}`}
                    >
                      <i className="fas fa-play mr-2"></i>
                      Play Recording
                    </Button>
                    
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full"
                      onClick={() => {
                        // Download file
                        const link = document.createElement('a');
                        link.href = recording.fileUrl;
                        link.download = `${recording.title}.mp3`;
                        document.body.appendChild(link);
                        link.click();
                        document.body.removeChild(link);
                      }}
                      data-testid={`button-download-${recording.id}`}
                    >
                      <i className="fas fa-download mr-2"></i>
                      Download
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="text-center py-16">
            <CardContent>
              <i className="fas fa-book-reader text-6xl text-muted-foreground mb-6"></i>
              <h3 className="text-2xl font-semibold text-foreground mb-4">Your Story Library is Empty</h3>
              <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                Start sending books to family members to receive beautiful recordings of them reading aloud. 
                Create a magical library of family voices that your children will treasure forever.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild data-testid="button-browse-books">
                  <a href="/books">
                    <i className="fas fa-book mr-2"></i>
                    Browse Book Catalog
                  </a>
                </Button>
                <Button variant="outline" size="lg" asChild data-testid="button-add-family">
                  <a href="/family">
                    <i className="fas fa-users mr-2"></i>
                    Add Family Members
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Usage Tips */}
        {recordings && recordings.length > 0 && (
          <Card className="mt-12 bg-muted/30">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <i className="fas fa-lightbulb text-primary"></i>
                <span>Tips for Your Story Library</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2">Create Bedtime Playlists</h4>
                  <p className="text-sm text-muted-foreground">
                    Organize recordings by reader or story type for easy bedtime selection.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Share with Extended Family</h4>
                  <p className="text-sm text-muted-foreground">
                    Download recordings to share with other family members who might enjoy them.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Perfect for Travel</h4>
                  <p className="text-sm text-muted-foreground">
                    Download stories for offline listening during car trips or plane rides.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Preserve Memories</h4>
                  <p className="text-sm text-muted-foreground">
                    These recordings become precious keepsakes of your loved ones' voices.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </main>

      <Footer />
    </div>
  );
}
