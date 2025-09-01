import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { apiRequest, queryClient } from "@/lib/queryClient";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertBookRequestSchema } from "@shared/schema";
import type { Book, FamilyMember } from "@shared/schema";
import { z } from "zod";

// Sample books data
const sampleBooks: Book[] = [
  {
    id: "1",
    title: "The Very Hungry Caterpillar",
    author: "Eric Carle",
    description: "A classic story about a caterpillar's transformation into a beautiful butterfly, teaching children about growth and change.",
    ageRange: "0-6",
    genre: "Educational",
    coverImageUrl: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=300",
    pages: 26,
    readingTimeMinutes: 5,
    isActive: true,
    createdAt: new Date(),
  },
  {
    id: "2",
    title: "Where the Wild Things Are",
    author: "Maurice Sendak",
    description: "Max's adventure to the land of the Wild Things, a story about imagination and coming home.",
    ageRange: "3-8",
    genre: "Fantasy",
    coverImageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=300",
    pages: 48,
    readingTimeMinutes: 10,
    isActive: true,
    createdAt: new Date(),
  },
  {
    id: "3",
    title: "The Giving Tree",
    author: "Shel Silverstein",
    description: "A heartwarming story about the relationship between a tree and a boy throughout his life.",
    ageRange: "4-10",
    genre: "Philosophy",
    coverImageUrl: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=300",
    pages: 64,
    readingTimeMinutes: 8,
    isActive: true,
    createdAt: new Date(),
  },
  {
    id: "4",
    title: "Goodnight Moon",
    author: "Margaret Wise Brown",
    description: "A soothing bedtime story perfect for winding down at the end of the day.",
    ageRange: "0-4",
    genre: "Bedtime",
    coverImageUrl: "https://images.unsplash.com/photo-1589903308904-1010c2294adc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=300",
    pages: 32,
    readingTimeMinutes: 6,
    isActive: true,
    createdAt: new Date(),
  },
  {
    id: "5",
    title: "The Cat in the Hat",
    author: "Dr. Seuss",
    description: "A fun-filled adventure with the Cat in the Hat on a rainy day.",
    ageRange: "3-7",
    genre: "Adventure",
    coverImageUrl: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=300",
    pages: 61,
    readingTimeMinutes: 12,
    isActive: true,
    createdAt: new Date(),
  },
  {
    id: "6",
    title: "Chicka Chicka Boom Boom",
    author: "Bill Martin Jr.",
    description: "An alphabetic adventure with letters climbing up a coconut tree.",
    ageRange: "2-6",
    genre: "Educational",
    coverImageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=300",
    pages: 36,
    readingTimeMinutes: 7,
    isActive: true,
    createdAt: new Date(),
  },
];

const requestFormSchema = insertBookRequestSchema.extend({
  familyMemberId: z.string().min(1, "Please select a family member"),
  bookId: z.string().min(1, "Book is required"),
  personalNote: z.string().optional(),
});

export default function BookCatalog() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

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

  const { data: familyMembers } = useQuery<FamilyMember[]>({
    queryKey: ["/api/family-members"],
    retry: false,
  });

  const form = useForm<z.infer<typeof requestFormSchema>>({
    resolver: zodResolver(requestFormSchema),
    defaultValues: {
      familyMemberId: "",
      bookId: "",
      personalNote: "",
    },
  });

  const sendBookMutation = useMutation({
    mutationFn: async (data: z.infer<typeof requestFormSchema>) => {
      await apiRequest("POST", "/api/book-requests", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/book-requests"] });
      setIsDialogOpen(false);
      setSelectedBook(null);
      form.reset();
      toast({
        title: "Success",
        description: "Book request sent successfully! We'll ship it to your family member soon.",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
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
      toast({
        title: "Error",
        description: "Failed to send book request. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSendBook = (book: Book) => {
    if (!familyMembers || familyMembers.length === 0) {
      toast({
        title: "No Family Members",
        description: "Please add family members first before sending books.",
        variant: "destructive",
      });
      return;
    }
    
    setSelectedBook(book);
    form.setValue("bookId", book.id);
    setIsDialogOpen(true);
  };

  const onSubmit = (data: z.infer<typeof requestFormSchema>) => {
    sendBookMutation.mutate(data);
  };

  if (!isAuthenticated || isLoading) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Book Catalog</h1>
          <p className="text-xl text-muted-foreground">
            Choose from our carefully curated collection of children's books
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sampleBooks.map((book) => (
            <Card key={book.id} className="hover:shadow-lg transition-shadow">
              <div className="aspect-[4/3] relative overflow-hidden rounded-t-lg">
                <img 
                  src={book.coverImageUrl || ''} 
                  alt={book.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <CardHeader className="pb-3">
                <CardTitle className="line-clamp-2">{book.title}</CardTitle>
                <p className="text-sm text-muted-foreground">by {book.author}</p>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                  {book.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                    Ages {book.ageRange}
                  </span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-secondary/50 text-secondary-foreground">
                    {book.genre}
                  </span>
                  {book.readingTimeMinutes && (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-muted text-muted-foreground">
                      {book.readingTimeMinutes} min read
                    </span>
                  )}
                </div>
                
                <Button 
                  onClick={() => handleSendBook(book)} 
                  className="w-full"
                  data-testid={`button-send-book-${book.id}`}
                >
                  <i className="fas fa-paper-plane mr-2"></i>
                  Send This Book
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Send Book to Family Member</DialogTitle>
            </DialogHeader>
            {selectedBook && (
              <div className="mb-4 p-4 bg-muted/30 rounded-lg">
                <h4 className="font-semibold">{selectedBook.title}</h4>
                <p className="text-sm text-muted-foreground">by {selectedBook.author}</p>
              </div>
            )}
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="familyMemberId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Send to Family Member *</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-family-member">
                            <SelectValue placeholder="Select family member" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {familyMembers?.map((member) => (
                            <SelectItem key={member.id} value={member.id}>
                              {member.name} ({member.relationship})
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="personalNote"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Personal Note (Optional)</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Add a personal message to include with the book..."
                          className="resize-none"
                          {...field}
                          data-testid="input-personal-note"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <div className="flex justify-end space-x-2 pt-4">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={sendBookMutation.isPending} data-testid="button-confirm-send">
                    {sendBookMutation.isPending ? "Sending..." : "Send Book"}
                  </Button>
                </div>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </main>

      <Footer />
    </div>
  );
}
