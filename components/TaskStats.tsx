import { useTasks } from "@/contexts/TaskContext";
import { Card } from "@/components/ui/card";
import { CheckCircle2, Circle, Clock } from "lucide-react";

export default function TaskStats () {
  const { getTaskStats } = useTasks();
  const stats = getTaskStats();

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Card className="p-6 bg-card border-border hover:shadow-md transition-shadow">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-pending/10 rounded-lg">
            <Circle className="h-6 w-6 text-pending" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Pending</p>
            <p className="text-3xl font-bold text-card-foreground">{stats.pending}</p>
          </div>
        </div>
      </Card>

      <Card className="p-6 bg-card border-border hover:shadow-md transition-shadow">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-primary/10 rounded-lg">
            <Clock className="h-6 w-6 text-primary" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">In Progress</p>
            <p className="text-3xl font-bold text-card-foreground">{stats.inProgress}</p>
          </div>
        </div>
      </Card>

      <Card className="p-6 bg-card border-border hover:shadow-md transition-shadow">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-success/10 rounded-lg">
            <CheckCircle2 className="h-6 w-6 text-success" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Completed</p>
            <p className="text-3xl font-bold text-card-foreground">{stats.completed}</p>
          </div>
        </div>
      </Card>
    </div>
  );
};