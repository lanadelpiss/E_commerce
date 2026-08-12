import { ProductGridSkeleton } from "@/components/Skeleton";

export default function Loading() {
  return (
    <div className="container" style={{ paddingBlock: 64 }}>
      <div className="skeleton" style={{ width: "40%", height: 36, marginBottom: 16 }} />
      <div className="skeleton" style={{ width: "25%", height: 14, marginBottom: 40 }} />
      <ProductGridSkeleton count={8} cols={4} />
    </div>
  );
}
