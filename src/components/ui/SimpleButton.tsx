import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  size?: 'default' | 'sm' | 'lg' | 'icon';
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'default', ...props }, ref) => {
    const baseClasses = "inline-flex items-center justify-center gap-1 whitespace-nowrap rounded text-base font-normal transition focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50";
    
    const variantClasses = {
      default: "bg-primary text-primary-foreground shadow hover:underline",
      destructive: "bg-destructive text-destructive-foreground shadow-sm hover:underline",
      outline: "border border-primary text-primary bg-transparent shadow-sm hover:underline",
      secondary: "bg-secondary text-secondary-foreground shadow-sm hover:underline",
      ghost: "bg-transparent text-foreground hover:underline",
      link: "text-primary underline-offset-4 hover:underline",
    };
    
    const sizeClasses = {
      default: "h-10 px-4 py-4",
      sm: "h-8 rounded px-4 py-2.5",
      lg: "h-12 rounded px-4 py-4",
      icon: "h-8 w-8 rounded-full",
    };

    return (
      <button
        className={cn(baseClasses, variantClasses[variant], sizeClasses[size], className)}
        ref={ref}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export { Button };
