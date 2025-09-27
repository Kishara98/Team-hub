import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Header from "@/components/Header";
import OnboardingHub from "@/components/onboarding/OnboardingHub";
import TaskDashboard from "@/components/tasks/TaskDashboard";

const Index = () => {
  const [activeTab, setActiveTab] = useState("onboarding");

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-hero bg-clip-text text-transparent mb-4">
            Team Hub
          </h1>
          <p className="text-lg text-muted-foreground">
            Your complete onboarding and task management platform
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="onboarding" className="text-base">
              Onboarding Hub
            </TabsTrigger>
            <TabsTrigger value="tasks" className="text-base">
              Task Dashboard
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="onboarding" className="space-y-6">
            <OnboardingHub />
          </TabsContent>
          
          <TabsContent value="tasks" className="space-y-6">
            <TaskDashboard />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Index;