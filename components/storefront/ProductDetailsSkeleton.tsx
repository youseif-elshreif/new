import { Skeleton } from "@/components/ui/Skeleton";

export function ProductDetailsSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading product"
      className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-8 px-4 py-8 sm:px-6"
    >
      <Skeleton className="h-5 w-56" />
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="flex flex-col gap-3 md:flex-row md:gap-4">
          <Skeleton className="aspect-[3/4] flex-1 rounded-xl" />
          <div className="flex gap-2 md:flex-col">
            <Skeleton className="aspect-square w-20 rounded-lg md:w-24" />
            <Skeleton className="aspect-square w-20 rounded-lg md:w-24" />
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <Skeleton className="h-8 w-2/3" />
          <Skeleton className="h-5 w-40" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-24 w-full" />
        </div>
      </div>
    </div>
  );
}