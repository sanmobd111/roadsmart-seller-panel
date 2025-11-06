"use client"

import React, { forwardRef } from "react"
import * as CheckboxPrimitive from "@radix-ui/react-checkbox"
import { Check } from "lucide-react"

import { cn } from "@/lib/utils"

const Checkbox2 = forwardRef((props, ref) => {
  const { className, ...rest } = props

  return (
    <CheckboxPrimitive.Root
      ref={ref}
      className={cn(
        "peer h-[22px] aspect-square w-[22px] shrink-0 rounded-[6px] border border-border bg-white ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:border-primary",
        className
      )}
      {...rest}
    >
      <CheckboxPrimitive.Indicator
        className={cn(
          "flex items-center justify-center transition-colors",
          "text-border data-[state=checked]:text-primary"
        )}
        forceMount // 
      >
        <Check className="h-3.5 w-3.5" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
})

Checkbox2.displayName = "Checkbox2"

export { Checkbox2 }
