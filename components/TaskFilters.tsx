import { TaskStatus } from "@/contexts/TaskContext";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { ArrowUpDown } from "lucide-react";

interface TaskFiltersProps {
  onFilterChange: (status: TaskStatus | "All") => void;
  onSortChange: () => void;
  sortAscending: boolean;
}

export const TaskFilters = ({
  onFilterChange,
  onSortChange,
  sortAscending,
}: TaskFiltersProps) => {
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <Select onValueChange={(value) => onFilterChange(value as TaskStatus | "All")}>
        <SelectTrigger className="w-full sm:w-[200px]">
          <SelectValue placeholder="Filter by status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="All">All Tasks</SelectItem>
          <SelectItem value="Pending">Pending</SelectItem>
          <SelectItem value="In Progress">In Progress</SelectItem>
          <SelectItem value="Completed">Completed</SelectItem>
        </SelectContent>
      </Select>

      <Button
        variant="outline"
        onClick={onSortChange}
        className="w-full sm:w-auto gap-2"
      >
        <ArrowUpDown className="h-4 w-4" />
        Sort by Due Date {sortAscending ? "↑" : "↓"}
      </Button>
    </div>
  );
};