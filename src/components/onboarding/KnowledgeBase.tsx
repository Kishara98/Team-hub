import { ExternalLink, FileText, Github, PlayCircle, BookOpen } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { knowledgeLinks } from "@/data/sampleData";

const KnowledgeBase = () => {
  const essentialLinks = knowledgeLinks.filter(link => link.category === "essential");
  const optionalLinks = knowledgeLinks.filter(link => link.category === "optional");

  const getIcon = (type: string) => {
    switch (type) {
      case "confluence": return <BookOpen className="h-4 w-4" />;
      case "github": return <Github className="h-4 w-4" />;
      case "documentation": return <FileText className="h-4 w-4" />;
      case "video": return <PlayCircle className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  const LinkCard = ({ link }: { link: typeof knowledgeLinks[0] }) => (
    <Card className="hover:shadow-elevated transition-shadow group">
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-3 flex-1">
            <div className="p-2 bg-accent rounded-lg">
              {getIcon(link.type)}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-medium text-foreground group-hover:text-primary transition-colors">
                {link.title}
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                {link.description}
              </p>
              <div className="flex items-center space-x-2 mt-2">
                <span className="text-xs px-2 py-1 bg-secondary rounded-md capitalize">
                  {link.type}
                </span>
              </div>
            </div>
          </div>
          <Button variant="ghost" size="sm" className="flex-shrink-0">
            <ExternalLink className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <Card className="shadow-card">
      <CardHeader>
        <CardTitle>Knowledge Base</CardTitle>
        <CardDescription>
          Important resources to help you get up to speed
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="essential" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="essential">
              Essential ({essentialLinks.length})
            </TabsTrigger>
            <TabsTrigger value="optional">
              Optional ({optionalLinks.length})
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="essential" className="space-y-4 mt-6">
            <div className="grid gap-4 lg:grid-cols-2">
              {essentialLinks.map((link) => (
                <LinkCard key={link.id} link={link} />
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="optional" className="space-y-4 mt-6">
            <div className="grid gap-4 lg:grid-cols-2">
              {optionalLinks.map((link) => (
                <LinkCard key={link.id} link={link} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default KnowledgeBase;