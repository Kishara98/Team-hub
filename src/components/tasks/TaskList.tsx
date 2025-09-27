import { useState } from "react";
import { Filter, Search } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TaskCard from "./TaskCard";
import { Task } from "@/data/sampleData";

interface TaskListProps {
  tasks: Task[];
  onUpdateStatus: (taskId: string, status: Task["status"]) => void;
}

const TaskList = ({ tasks, onUpdateStatus }: TaskListProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [sourceFilter, setSourceFilter] = useState<string>("all");
  const [priorityFilter, setPriorityFilter] = useState<string>("all");

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || task.status === statusFilter;
    const matchesSource = sourceFilter === "all" || task.source === sourceFilter;
    const matchesPriority = priorityFilter === "all" || task.priority === priorityFilter;
    
    return matchesSearch && matchesStatus && matchesSource && matchesPriority;
  });

  const getTasksByStatus = (status: Task["status"]) => 
    filteredTasks.filter(task => task.status === status);

  const pendingTasks = getTasksByStatus("pending");
  const inProgressTasks = getTasksByStatus("in-progress");
  const completedTasks = getTasksByStatus("completed");

  const getStatusColor = (status: Task["status"]) => {
    switch (status) {
      case "pending": return "text-warning";
      case "in-progress": return "text-primary";
      case "completed": return "text-success";
      default: return "text-muted-foreground";
    }
  };

  return (
    <Card className="shadow-card">
      <CardHeader>
        <CardTitle>Task Dashboard</CardTitle>
        <CardDescription>
          Manage your tasks from multiple sources
        </CardDescription>
        
        {/* Filters */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Search className="h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search tasks..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1"
            />
          </div>
          
          <div className="flex flex-wrap gap-2">
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="in-progress">In Progress</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <Select value={sourceFilter} onValueChange={setSourceFilter}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Source" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Sources</SelectItem>
                <SelectItem value="manual">Manual</SelectItem>
                <SelectItem value="jira">Jira</SelectItem>
                <SelectItem value="topdesk">Topdesk</SelectItem>
              </SelectContent>
            </Select>
            
            <Select value={priorityFilter} onValueChange={setPriorityFilter}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Priority</SelectItem>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="high">High</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="all">
              All ({filteredTasks.length})
            </TabsTrigger>
            <TabsTrigger value="pending" className={getStatusColor("pending")}>
              Pending ({pendingTasks.length})
            </TabsTrigger>
            <TabsTrigger value="in-progress" className={getStatusColor("in-progress")}>
              In Progress ({inProgressTasks.length})
            </TabsTrigger>
            <TabsTrigger value="completed" className={getStatusColor("completed")}>
              Completed ({completedTasks.length})
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="all" className="space-y-4 mt-6">
            {filteredTasks.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                No tasks found matching your filters
              </div>
            ) : (
              <div className="space-y-4">
                {filteredTasks.map((task) => (
                  <TaskCard 
                    key={task.id} 
                    task={task} 
                    onUpdateStatus={onUpdateStatus}
                  />
                ))}
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="pending" className="space-y-4 mt-6">
            {pendingTasks.map((task) => (
              <TaskCard 
                key={task.id} 
                task={task} 
                onUpdateStatus={onUpdateStatus}
              />
            ))}
          </TabsContent>
          
          <TabsContent value="in-progress" className="space-y-4 mt-6">
            {inProgressTasks.map((task) => (
              <TaskCard 
                key={task.id} 
                task={task} 
                onUpdateStatus={onUpdateStatus}
              />
            ))}
          </TabsContent>
          
          <TabsContent value="completed" className="space-y-4 mt-6">
            {completedTasks.map((task) => (
              <TaskCard 
                key={task.id} 
                task={task} 
                onUpdateStatus={onUpdateStatus}
              />
            ))}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default TaskList;