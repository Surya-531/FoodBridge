import { cn } from "@/lib/utils";

interface GradientBackgroundProps {
  className?: string;
  variant?: "mesh" | "dark" | "hero";
  children: React.ReactNode;
}

export default function GradientBackground({
  className,
  variant = "mesh",
  children,
}: GradientBackgroundProps) {
  const variants = {
    mesh: "mesh-bg",
    dark: "bg-dark",
    hero: "bg-gradient-to-br from-primary-700 via-primary-600 to-primary-800",
  };

  return (
    <div className={cn("relative overflow-hidden", variants[variant], className)}>
      {variant === "dark" && (
        <>
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary-900/40 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-primary-800/20 rounded-full blur-3xl pointer-events-none" />
        </>
      )}
      {variant === "mesh" && (
        <>
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary-100 rounded-full blur-3xl opacity-40 pointer-events-none" />
          <div className="absolute top-1/2 -left-32 w-80 h-80 bg-accent/5 rounded-full blur-3xl opacity-60 pointer-events-none" />
        </>
      )}
      <div className="relative">{children}</div>
    </div>
  );
}
