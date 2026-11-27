import React from "react";
import { cn } from "@/src/lib/utils";

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  as?: "div" | "section" | "article";
}

export default function Container({
  as: Comp = "div",
  className,
  children,
  ...props
}: ContainerProps) {
  return (
    <Comp
      className={cn("max-w-[1280px] mx-auto px-4 md:px-6 w-full", className)}
      {...props}
    >
      {children}
    </Comp>
  );
}
