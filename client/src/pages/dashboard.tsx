import { useAuth } from "@/hooks/useAuth";
import type { FamilyMember, BookRequest, Recording } from "@shared/schema";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function Dashboard() {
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

  const { data: familyMembers, isLoading: familyLoading } = useQuery<FamilyMember[]>({
    queryKey: ["/api/family-members"],
    retry: false,
  });

  const { data: bookRequests, isLoading: requestsLoading } = useQuery<BookRequest[]>({
    queryKey: ["/api/book-requests"],
    retry: false,
  });

  const { data: recordings, isLoading: recordingsLoading } = useQuery<Recording[]>({
    queryKey: ["/api/recordings"],
    retry: false,
  });

  if (!isAuthenticated || isLoading) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Dashboard</h1>
          <p className="text-xl text-muted-foreground">
            Track your family's storytelling journey
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Family Members
              </CardTitle>
            </CardHeader>
            <CardContent>
              {familyLoading ? (
                <Skeleton className="h-8 w-16" />
              ) : (
                <div className="text-3xl font-bold text-foreground">
                  {familyMembers?.length || 0}
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Books Sent
              </CardTitle>
            </CardHeader>
            <CardContent>
              {requestsLoading ? (
                <Skeleton className="h-8 w-16" />
              ) : (
                <div className="text-3xl font-bold text-foreground">
                  {bookRequests?.length || 0}
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Recordings
              </CardTitle>
            </CardHeader>
            <CardContent>
              {recordingsLoading ? (
                <Skeleton className="h-8 w-16" />
              ) : (
                <div className="text-3xl font-bold text-foreground">
                  {recordings?.length || 0}
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Listening Time
              </CardTitle>
            </CardHeader>
            <CardContent>
              {recordingsLoading ? (
                <Skeleton className="h-8 w-24" />
              ) : (
                <div className="text-3xl font-bold text-foreground">
                  {recordings?.reduce((total: number, recording: Recording) => total + (recording.duration || 0), 0) || 0}m
                </div>
              )}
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
              {requestsLoading ? (
                <div className="space-y-3">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ) : bookRequests && bookRequests.length > 0 ? (
                <div className="space-y-3">
                  {bookRequests.slice(0, 5).map((request) => (
                    <div key={request.id} className="flex justify-between items-center p-3 bg-muted/30 rounded-lg">
                      <div>
                        <p className="font-medium">Book Request</p>
                        <p className="text-sm text-muted-foreground">
                          Status: {request.status}
                        </p>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {new Date(request.createdAt || new Date()).toLocaleDateString()}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <i className="fas fa-book-open text-4xl text-muted-foreground mb-4"></i>
                  <p className="text-muted-foreground">No book requests yet</p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Latest Recordings</CardTitle>
            </CardHeader>
            <CardContent>
              {recordingsLoading ? (
                <div className="space-y-3">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ) : recordings && recordings.length > 0 ? (
                <div className="space-y-3">
                  {recordings.slice(0, 5).map((recording) => (
                    <div key={recording.id} className="flex justify-between items-center p-3 bg-muted/30 rounded-lg">
                      <div>
                        <p className="font-medium">{recording.title}</p>
                        <p className="text-sm text-muted-foreground">
                          {recording.duration ? `${Math.floor(recording.duration / 60)}:${(recording.duration % 60).toString().padStart(2, '0')}` : 'Duration unknown'}
                        </p>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {new Date(recording.createdAt || new Date()).toLocaleDateString()}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <i className="fas fa-microphone text-4xl text-muted-foreground mb-4"></i>
                  <p className="text-muted-foreground">No recordings yet</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}
