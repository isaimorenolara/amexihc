// Adapted from React Bits (https://reactbits.dev), RubberSegment-TS-CSS. Copyright (c) 2026 David Haz,
// MIT + Commons Clause. Changes: native radios instead of buttons, no dragging, and the stretch runs on
// CSS transitions, so it needs neither `motion` nor any measuring.
import { useId, useState, type CSSProperties } from 'react'

export function RubberSegment<T extends string>({
  label,
  items,
  value,
  onChange,
}: {
  label: string
  items: readonly { value: T; label: string }[]
  value: T
  onChange: (value: T) => void
}) {
  const [direction, setDirection] = useState<'left' | 'right'>('right')
  const name = useId()
  const index = items.findIndex((item) => item.value === value)
  const share = 100 / items.length
  const edges = { '--rs-left': `${index * share}%`, '--rs-right': `${(items.length - index - 1) * share}%` }

  return (
    <fieldset className="rubber-segment" data-value={value} data-direction={direction}>
      <legend className="solo-lector">{label}</legend>
      {items.map((item, itemIndex) => (
        <label key={item.value} className="rubber-segment__item">
          <input
            type="radio"
            name={name}
            value={item.value}
            checked={item.value === value}
            onChange={() => {
              setDirection(itemIndex > index ? 'right' : 'left')
              onChange(item.value)
            }}
          />
          {item.label}
        </label>
      ))}
      <span className="rubber-segment__thumb" aria-hidden="true" style={edges as CSSProperties}>
        {items.map((item) => (
          <span key={item.value} className="rubber-segment__item">
            {item.label}
          </span>
        ))}
      </span>
    </fieldset>
  )
}
