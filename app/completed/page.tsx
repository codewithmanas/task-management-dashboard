import { CheckCircle2 } from "lucide-react";

const CompletedPage = () => {
  return (
    <div>
      <div className="flex items-center gap-3">
        <CheckCircle2 className="h-8 w-8 text-success" />
        <div>
          <h2 className="text-3xl font-bold text-foreground">
            Completed Tasks
          </h2>
          <p className="text-muted-foreground mt-1">2 tasks completed</p>
        </div>
      </div>
    </div>
  );
};

export default CompletedPage;
