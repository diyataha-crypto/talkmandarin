interface SliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  formatValue?: (value: number) => string;
}

/** Labeled range slider, used for adjustable audio playback speed. */
export function Slider({ label, value, min, max, step, onChange, formatValue }: SliderProps) {
  return (
    <label className="flex w-full max-w-xs flex-col gap-1">
      <span className="flex justify-between font-display text-sm font-bold text-tm-ink">
        <span>{label}</span>
        <span>{formatValue ? formatValue(value) : value}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-2 w-full cursor-pointer appearance-none rounded-full bg-tm-line accent-tm-teal"
      />
    </label>
  );
}
