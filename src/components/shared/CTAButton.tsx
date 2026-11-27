import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button, type ButtonProps } from "@/src/components/ui/button";
import { cn } from "@/src/lib/utils";

interface CTAButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  showArrow?: boolean;
  className?: string;
  external?: boolean;
}

export default function CTAButton({
  href,
  children,
  variant = "primary",
  size = "default",
  showArrow = true,
  className,
  external = false,
}: CTAButtonProps) {
  return (
    <Button asChild variant={variant} size={size} className={cn("group", className)}>
      {external ? (
        <a href={href} target="_blank" rel="noopener noreferrer">
          <span>{children}</span>
          {showArrow && (
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          )}
        </a>
      ) : (
        <Link href={href}>
          <span>{children}</span>
          {showArrow && (
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          )}
        </Link>
      )}
    </Button>
  );
}
