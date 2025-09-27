import { Calendar, ChevronDown, ChevronRight, ExternalLink, Flag, User } from "lucide-react";
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Task } from "@/data/sampleData";

interface TaskCardProps {
  task: Task;
  onUpdateStatus: (taskId: string, status: Task["status"]) => void;
}

const TaskCard = ({ task, onUpdateStatus }: TaskCardProps) => {
  const [showSubtasks, setShowSubtasks] = useState(false);
  
  const getSourceColor = (source: Task["source"]) => {
    switch (source) {
      case "jira": return "bg-blue-100 text-blue-800 border-blue-200";
      case "topdesk": return "bg-green-100 text-green-800 border-green-200";
      case "manual": return "bg-purple-100 text-purple-800 border-purple-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getPriorityColor = (priority: Task["priority"]) => {
    switch (priority) {
      case "high": return "text-destructive";
      case "medium": return "text-warning";
      case "low": return "text-muted-foreground";
      default: return "text-muted-foreground";
    }
  };

  const getStatusColor = (status: Task["status"]) => {
    switch (status) {
      case "pending": return "text-warning";
      case "in-progress": return "text-primary";
      case "completed": return "text-success";
      default: return "text-muted-foreground";
    }
  };

  const calculateProgress = () => {
    if (!task.subtasks || task.subtasks.length === 0) {
      return task.status === "completed" ? 100 : task.status === "in-progress" ? 50 : 0;
    }
    
    const completedSubtasks = task.subtasks.filter(subtask => subtask.status === "completed").length;
    return (completedSubtasks / task.subtasks.length) * 100;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <Card className="hover:shadow-elevated transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <span className={`text-xs px-2 py-1 rounded-md border ${getSourceColor(task.source)}`}>
                {task.source.toUpperCase()}
              </span>
              <Flag className={`h-4 w-4 ${getPriorityColor(task.priority)}`} />
              <span className="text-sm text-muted-foreground capitalize">
                {task.priority} priority
              </span>
            </div>
            
            <h3 className="font-semibold text-foreground mb-2">{task.title}</h3>
            
            {task.description && (
              <p className="text-sm text-muted-foreground mb-3">
                {task.description}
              </p>
            )}
            
            <div className="flex items-center space-x-4 text-xs text-muted-foreground mb-3">
              <div className="flex items-center space-x-1">
                <User className="h-3 w-3" />
                <span>{task.assignee}</span>
              </div>
              
              {task.dueDate && (
                <div className="flex items-center space-x-1">
                  <Calendar className="h-3 w-3" />
                  <span>{formatDate(task.dueDate)}</span>
                </div>
              )}
            </div>
            
            {/* Progress Bar */}
            <div className="mb-3">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-muted-foreground">Progress</span>
                <span className="text-xs text-muted-foreground">{Math.round(calculateProgress())}%</span>
              </div>
              <Progress value={calculateProgress()} className="h-2" />
            </div>
          </div>
          
          <div className="flex items-center space-x-2 ml-4">
            <Select 
              value={task.status} 
              onValueChange={(value: Task["status"]) => onUpdateStatus(task.id, value)}
            >
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
            
            <Button variant="ghost" size="icon">
              <ExternalLink className="h-4 w-4" />
            </Button>
          </div>
        </div>
        
        {/* Subtasks */}
        {task.subtasks && task.subtasks.length > 0 && (
          <div className="border-t pt-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowSubtasks(!showSubtasks)}
              className="p-0 h-auto font-normal text-sm text-muted-foreground hover:text-foreground"
            >
              {showSubtasks ? (
                <ChevronDown className="h-4 w-4 mr-1" />
              ) : (
                <ChevronRight className="h-4 w-4 mr-1" />
              )}
              {task.subtasks.length} subtask{task.subtasks.length !== 1 ? 's' : ''}
            </Button>
            
            {showSubtasks && (
              <div className="mt-3 space-y-2 pl-4 border-l-2 border-muted">
                {task.subtasks.map((subtask) => (
                  <div 
                    key={subtask.id}
                    className="flex items-center justify-between p-2 rounded-md bg-muted/30"
                  >
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-foreground">
                        {subtask.title}
                      </h4>
                      {subtask.description && (
                        <p className="text-xs text-muted-foreground mt-1">
                          {subtask.description}
                        </p>
                      )}
                    </div>
                    <span className={`text-xs px-2 py-1 rounded capitalize ${getStatusColor(subtask.status)}`}>
                      {subtask.status.replace('-', ' ')}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default TaskCard;