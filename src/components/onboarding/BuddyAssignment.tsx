import { MessageCircle, Send } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { teamMembers } from "@/data/sampleData";

const BuddyAssignment = () => {
  const buddy = teamMembers[0]; // Sarah Johnson as the assigned buddy

  return (
    <Card className="shadow-card">
      <CardHeader>
        <CardTitle>Your Buddy Assignment</CardTitle>
        <CardDescription>
          Get personalized help from your assigned team buddy  
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center space-x-4 p-4 bg-accent/30 rounded-lg">
          <Avatar className="h-12 w-12">
            <AvatarFallback className="bg-gradient-primary text-white font-semibold">
              {buddy.avatar}
            </AvatarFallback>
          </Avatar>
          
          <div className="flex-1">
            <h3 className="font-semibold text-foreground">{buddy.name}</h3>
            <p className="text-sm text-muted-foreground">{buddy.role}</p>
            <p className="text-sm text-muted-foreground">{buddy.location}</p>
          </div>
        </div>
        
        <div className="mt-4 space-y-3">
          <p className="text-sm text-muted-foreground">
            "{buddy.bio}"
          </p>
          
          <div className="flex space-x-2">
            <Button className="flex-1" size="sm">
              <MessageCircle className="h-4 w-4 mr-2" />
              Start Chat
            </Button>
            <Button variant="outline" size="sm">
              <Send className="h-4 w-4 mr-2" />
              Send Email
            </Button>
          </div>
          
          <div className="text-xs text-muted-foreground bg-muted/50 p-3 rounded-lg">
            <p><strong>Pro tip:</strong> Your buddy has been automatically notified about your onboarding. Feel free to reach out with any questions!</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default BuddyAssignment;