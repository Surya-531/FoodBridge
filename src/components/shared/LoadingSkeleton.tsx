import { cn } from "@/lib/utils";

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        "skeleton rounded-xl bg-slate-200",
        className
      )}
    />
  );
}

export function ProgramCardSkeleton() {
  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-card border border-slate-100">
      <Skeleton className="h-52 rounded-none" />
      <div className="p-5 space-y-3">
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
        <div className="flex gap-4 pt-2">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-4 w-20" />
        </div>
        <Skeleton className="h-2 w-full rounded-full" />
        <Skeleton className="h-10 w-full rounded-xl mt-2" />
      </div>
    </div>
  );
}

export function StatCardSkeleton() {
  return (
    <div className="p-6 bg-white rounded-2xl shadow-card border border-slate-50">
      <Skeleton className="h-10 w-24 mb-2" />
      <Skeleton className="h-4 w-20" />
    </div>
  );
}
