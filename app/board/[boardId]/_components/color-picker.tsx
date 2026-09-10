"use client";
import { colorToCss } from "@/lib/utils";
import { Color } from "@/types/canvas";
import { cn } from "@/lib/utils";

interface ColorPickerProps {
  onChange: (color: Color) => void;
}

export const ColorPicker = ({ onChange }: ColorPickerProps) => {
  return (
    <div className='flex flex-wrap gap-1.5 items-center max-w-[148px] pr-2.5 mr-2.5 border-r border-border'>
      <ColorButton color={{ r: 79, g: 70, b: 229 }} onClick={onChange} label='Indigo' />
      <ColorButton color={{ r: 39, g: 142, b: 237 }} onClick={onChange} label='Blue' />
      <ColorButton color={{ r: 68, g: 202, b: 99 }} onClick={onChange} label='Green' />
      <ColorButton color={{ r: 250, g: 204, b: 21 }} onClick={onChange} label='Yellow' />
      <ColorButton color={{ r: 252, g: 142, b: 42 }} onClick={onChange} label='Orange' />
      <ColorButton color={{ r: 220, g: 38, b: 38 }} onClick={onChange} label='Red' />
      <ColorButton color={{ r: 24, g: 24, b: 27 }} onClick={onChange} label='Ink' />
      <ColorButton color={{ r: 255, g: 255, b: 255 }} onClick={onChange} label='White' />
    </div>
  );
};

interface ColorButtonProps {
  onClick: (color: Color) => void;
  color: Color;
  label: string;
}

const ColorButton = ({ onClick, color, label }: ColorButtonProps) => {
  return (
    <button
      aria-label={`Fill ${label}`}
      title={label}
      className={cn(
        "w-7 h-7 flex items-center justify-center rounded-lg transition-transform duration-150",
        "hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
      )}
      onClick={() => onClick(color)}
    >
      <span
        className='h-6 w-6 rounded-md border border-black/10 dark:border-white/15 shadow-sm'
        style={{ background: colorToCss(color) }}
      />
    </button>
  );
};
