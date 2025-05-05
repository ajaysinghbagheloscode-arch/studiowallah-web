"use client"

import { useState } from "react"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import type { Variant } from "@/types"

interface ProductVariantSelectorProps {
  variants: Variant[]
}

export function ProductVariantSelector({ variants }: ProductVariantSelectorProps) {
  const [selectedVariant, setSelectedVariant] = useState(variants[0]?.id || "")

  // Group variants by color
  const colorOptions = [...new Set(variants.map((variant) => variant.color))]

  return (
    <div className="space-y-4">
      {colorOptions.length > 0 && (
        <div className="space-y-2">
          <Label htmlFor="color">Color</Label>
          <RadioGroup
            id="color"
            value={selectedVariant}
            onValueChange={setSelectedVariant}
            className="flex flex-wrap gap-2"
          >
            {variants.map((variant) => (
              <div key={variant.id} className="flex items-center space-x-2">
                <RadioGroupItem value={variant.id} id={`color-${variant.id}`} className="peer sr-only" />
                <Label
                  htmlFor={`color-${variant.id}`}
                  className="flex items-center justify-center rounded-md border-2 border-muted bg-popover px-3 py-2 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                >
                  <div className="mr-2 h-4 w-4 rounded-full border" style={{ backgroundColor: variant.color }} />
                  {variant.color}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>
      )}
    </div>
  )
}
