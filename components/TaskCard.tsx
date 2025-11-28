import { Task, TaskStatus } from "@/contexts/TaskContext";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Pencil, Trash2, Calendar } from "lucide-react";
import { format } from "date-fns";

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

const statusConfig: Record<TaskStatus, { color: string; label: string }> = {
  Pending: { color: "bg-pending text-pending-foreground", label: "Pending" },
  "In Progress": { color: "bg-primary text-primary-foreground", label: "In Progress" },
  Completed: { color: "bg-success text-success-foreground", label: "Completed" },
};

export const TaskCard = ({ task, onEdit, onDelete }: TaskCardProps) => {
  const statusInfo = statusConfig[task.status];

  return (
    <Card className="p-4 hover:shadow-lg transition-all duration-200 border-border bg-card">
      <div className="flex flex-col gap-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-card-foreground text-lg truncate">
              {task.title}
            </h3>
            <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
              {task.description}
            </p>
          </div>
          <Badge className={`${statusInfo.color} shrink-0`}>
            {statusInfo.label}
          </Badge>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-border">
          <div className="flex items-center gap-1.5 text-muted-foreground text-sm">
            <Calendar className="h-4 w-4" />
            <span>{format(task.dueDate, "MMM dd, yyyy")}</span>
          </div>

          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onEdit(task)}
              className="h-8 w-8 p-0 hover:bg-secondary"
            >
              <Pencil className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(task.id)}
              className="h-8 w-8 p-0 hover:bg-destructive/10 hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
};