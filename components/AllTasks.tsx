"use client";

import { Plus } from "lucide-react";
import TaskStats from "./TaskStats";
import { Button } from "./ui/button";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { toast } from "sonner";
import { Task, TaskStatus, useTasks } from "@/contexts/TaskContext";
import { TaskFilters } from "./TaskFilters";
import { TaskCard } from "./TaskCard";
import { TaskForm } from "./TaskForm";

const AllTasks = () => {
  const { tasks, addTask, updateTask, deleteTask, filterByStatus, sortByDueDate } = useTasks();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [filterStatus, setFilterStatus] = useState<TaskStatus | "All">("All");
  const [sortAscending, setSortAscending] = useState(true);

  const handleAddTask = (taskData: Omit<Task, "id" | "createdAt">) => {
    addTask(taskData);
    setIsDialogOpen(false);
    toast.success("Task added successfully!");
  };

  const handleUpdateTask = (taskData: Omit<Task, "id" | "createdAt">) => {
    if (editingTask) {
      updateTask(editingTask.id, taskData);
      setEditingTask(null);
      setIsDialogOpen(false);
      toast.success("Task updated successfully!");
    }
  };

  const handleDeleteTask = (id: string) => {
    deleteTask(id);
    toast.success("Task deleted successfully!");
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setEditingTask(null);
  };

  const handleFilterChange = (status: TaskStatus | "All") => {
    setFilterStatus(status);
  };

  const handleSortToggle = () => {
    setSortAscending(!sortAscending);
  };

  const getFilteredAndSortedTasks = () => {
    const filtered = filterByStatus(filterStatus);
    return [...filtered].sort((a, b) =>
      sortAscending
        ? a.dueDate.getTime() - b.dueDate.getTime()
        : b.dueDate.getTime() - a.dueDate.getTime()
    );
  };

  const displayTasks = getFilteredAndSortedTasks();

  return (
    <div>
      <div className="space-y-8">
        <TaskStats />

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-3xl font-bold text-foreground">All Tasks</h2>
            <p className="text-muted-foreground mt-1">
              Manage your tasks and stay organized
            </p>
          </div>
          <Button
            onClick={() => setIsDialogOpen(true)}
            className="gap-2 w-full sm:w-auto"
          >
            <Plus className="h-4 w-4" />
            Add Task
          </Button>
        </div>

        <TaskFilters
          onFilterChange={handleFilterChange}
          onSortChange={handleSortToggle}
          sortAscending={sortAscending}
        />

                {displayTasks.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              {filterStatus === "All" 
                ? "No tasks yet. Create your first task to get started!" 
                : `No ${filterStatus.toLowerCase()} tasks found.`}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {displayTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onEdit={handleEditTask}
                onDelete={handleDeleteTask}
              />
            ))}
          </div>
        )}
      </div>

      <Dialog open={isDialogOpen} onOpenChange={handleCloseDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingTask ? "Edit Task" : "Add New Task"}
            </DialogTitle>
          </DialogHeader>
          <TaskForm
            task={editingTask || undefined}
            onSubmit={editingTask ? handleUpdateTask : handleAddTask}
            onCancel={handleCloseDialog}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AllTasks;
