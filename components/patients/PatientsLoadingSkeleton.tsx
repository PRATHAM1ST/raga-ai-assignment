import { Card } from "@/components/ui/Card";
import { Skeleton } from "@/components/shared/Skeleton";

export function PatientsLoadingSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <Card className="space-y-3" key={index}>
          <div className="flex items-start justify-between gap-2">
            <div className="space-y-2">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-3 w-24" />
            </div>
            <Skeleton className="h-6 w-14 rounded-full" />
          </div>
          <Skeleton className="h-20 w-full rounded-xl" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-11 w-full rounded-xl" />
        </Card>
      ))}
    </div>
  );
}
