"use client";

import * as React from "react";
import * as SwitchPrimitive from "@radix-ui/react-switch";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const switchVariants = cva(
  "peer inline-flex items-center border border-transparent rounded-full shadow-xs transition-all outline-none disabled:cursor-not-allowed disabled:opacity-50 focus-visible:ring-[3px] focus-visible:ring-ring/50",
  {
    variants: {
      size: {
        sm: "h-5 w-9", // 20px x 36px
        md: "h-6 w-10", // 24px x 40px
        lg: "h-7 w-11", // 28px x 44px
        following: "h-7 w-12", // 28px x 44px
      },
    },
    defaultVariants: {
      size: "md",
    },
  }
);

const thumbVariants = cva(
  "pointer-events-none block rounded-full ring-0 transition-transform",
  {
    variants: {
      size: {
        sm: "size-3 data-[state=checked]:translate-x-[calc(100%-5px)]", // 12px bolita
        md: "size-4 data-[state=checked]:translate-x-[calc(100%-4px)]", // 16px bolita
        lg: "size-5 data-[state=checked]:translate-x-[calc(100%-5px)]", // 20px bolita
        following: "size-7 data-[state=checked]:translate-x-[calc(100%-7px)]", // 20px bolita
      },
    },
    defaultVariants: {
      size: "md",
    },
  }
);

type SwitchProps = React.ComponentProps<typeof SwitchPrimitive.Root> &
  VariantProps<typeof switchVariants>;

// Componente principal
function Switch({ className, size, ...props }: SwitchProps) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        switchVariants({ size }),
        "data-[state=checked]:bg-primary data-[state=unchecked]:bg-input dark:data-[state=unchecked]:bg-input/80",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          thumbVariants({ size }),
          "bg-background dark:data-[state=unchecked]:bg-foreground dark:data-[state=checked]:bg-primary-foreground data-[state=unchecked]:translate-x-0"
        )}
      />
    </SwitchPrimitive.Root>
  );
}

export { Switch };
