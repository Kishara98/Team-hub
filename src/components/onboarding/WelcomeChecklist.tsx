import { useState } from "react";
import { CheckCircle2, Circle, ExternalLink } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { checklistItems, ChecklistItem } from "@/data/sampleData";

const WelcomeChecklist = () => {
  const [items, setItems] = useState<ChecklistItem[]>(checklistItems);

  const toggleItem = (id: string) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  const completedCount = items.filter(item => item.completed).length;
  const totalCount = items.length;
  const progressPercentage = (completedCount / totalCount) * 100;

  return (
    <Card className="shadow-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          Welcome Checklist
          <span className="text-sm font-normal text-muted-foreground">
            ({completedCount}/{totalCount})
          </span>
        </CardTitle>
        <CardDescription>
          Complete these essential steps to get started
        </CardDescription>
        <div className="w-full bg-secondary rounded-full h-2 mt-2">
          <div 
            className="bg-gradient-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {items.map((item) => (
          <div 
            key={item.id}
            className="flex items-start space-x-3 p-3 rounded-lg hover:bg-accent/50 transition-colors"
          >
            <button
              onClick={() => toggleItem(item.id)}
              className="mt-0.5 flex-shrink-0"
            >
              {item.completed ? (
                <CheckCircle2 className="h-5 w-5 text-success" />
              ) : (
                <Circle className="h-5 w-5 text-muted-foreground hover:text-primary transition-colors" />
              )}
            </button>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h4 className={`font-medium ${item.completed ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
                  {item.title}
                </h4>
                {item.required && (
                  <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                    Required
                  </span>
                )}
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                {item.description}
              </p>
            </div>
            
            <Button variant="ghost" size="sm" className="flex-shrink-0">
              <ExternalLink className="h-4 w-4" />
            </Button>
          </div>
        ))}
        
        {completedCount === totalCount && (
          <div className="text-center p-4 bg-success/10 rounded-lg border border-success/20">
            <p className="text-success font-medium">🎉 Great job! You've completed all onboarding steps!</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default WelcomeChecklist;