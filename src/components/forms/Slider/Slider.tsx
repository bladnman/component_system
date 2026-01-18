import { forwardRef } from 'react'
import * as SliderPrimitive from '@radix-ui/react-slider'
import type { SliderProps } from './Slider.types'
import { useSlider } from './useSlider'
import { cn } from '@/utils/cn'

export const Slider = forwardRef<React.ElementRef<typeof SliderPrimitive.Root>, SliderProps>(
  function Slider({ className, ...props }, ref) {
    const { rootStyles, trackStyles, rangeStyles, thumbStyles } = useSlider()

    return (
      <SliderPrimitive.Root ref={ref} className={cn(rootStyles, className)} {...props}>
        <SliderPrimitive.Track className={trackStyles}>
          <SliderPrimitive.Range className={rangeStyles} />
        </SliderPrimitive.Track>
        <SliderPrimitive.Thumb className={thumbStyles} />
      </SliderPrimitive.Root>
    )
  }
)
