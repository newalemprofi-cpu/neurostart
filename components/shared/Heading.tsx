import { cn } from "@/lib/utils";

interface HeadingProps {
  as?: "h1" | "h2" | "h3";
  children: React.ReactNode;
  className?: string;
  gradient?: boolean;
  centered?: boolean;
}

export default function Heading({
  as: Tag = "h2",
  children,
  className,
  gradient = false,
  centered = true,
}: HeadingProps) {
  return (
    <Tag
      className={cn(
        "font-bold tracking-tight leading-tight",
        Tag === "h1" && "text-4xl sm:text-5xl lg:text-6xl xl:text-7xl",
        Tag === "h2" && "text-3xl sm:text-4xl lg:text-5xl",
        Tag === "h3" && "text-xl sm:text-2xl",
        gradient && "gradient-text",
        centered && "text-center",
        className
      )}
    >
      {children}
    </Tag>
  );
}
