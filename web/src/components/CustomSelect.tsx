import { useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";

export interface SelectOption {
  value: string;
  label: string;
  count?: number;
}

interface CustomSelectProps {
  label?: string;
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  icon?: React.ReactNode;
  placement?: "top" | "bottom" | "auto";
}

export function CustomSelect({
  label,
  options,
  value,
  onChange,
  placeholder = "Select an option",
  icon,
  placement = "auto",
}: CustomSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [openUpwards, setOpenUpwards] = useState(placement === "top");
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((opt) => opt.value === value);

  useEffect(() => {
    if (isOpen && dropdownRef.current) {
      if (placement === "top") {
        setOpenUpwards(true);
      } else if (placement === "bottom") {
        setOpenUpwards(false);
      } else {
        // Auto calculate distance to bottom of viewport
        const rect = dropdownRef.current.getBoundingClientRect();
        const spaceBelow = window.innerHeight - rect.bottom;
        const spaceAbove = rect.top;
        if (spaceBelow < 260 && spaceAbove > 200) {
          setOpenUpwards(true);
        } else {
          setOpenUpwards(false);
        }
      }
    }
  }, [isOpen, placement]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div className="relative" ref={dropdownRef}>
      {label && (
        <label className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-slate-400 font-mono">
          {label}
        </label>
      )}

      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`flex w-full items-center justify-between gap-2 rounded-xl border bg-[#0a0f1d] px-3.5 py-2.5 text-xs text-white transition-all outline-none ${
          isOpen
            ? "border-indigo-500 ring-2 ring-indigo-500/20 shadow-lg shadow-indigo-500/10"
            : "border-white/10 hover:border-white/20 hover:bg-[#0e1526]"
        }`}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-2 truncate">
          {icon && <span className="text-indigo-400 flex-shrink-0">{icon}</span>}
          <span className={`truncate font-medium ${selectedOption ? "text-white" : "text-slate-400"}`}>
            {selectedOption ? selectedOption.label : placeholder}
          </span>
        </div>
        <ChevronDown
          className={`h-3.5 w-3.5 flex-shrink-0 text-slate-400 transition-transform duration-200 ${
            isOpen ? (openUpwards ? "rotate-0 text-indigo-400" : "rotate-180 text-indigo-400") : ""
          }`}
        />
      </button>

      {/* Custom Dark Popover Menu (Opens Top or Bottom dynamically) */}
      {isOpen && (
        <div
          className={`absolute z-50 max-h-64 w-full overflow-y-auto rounded-xl border border-white/15 bg-[#090d19]/95 p-1.5 shadow-2xl backdrop-blur-2xl scrollbar-thin ${
            openUpwards ? "bottom-full mb-1.5" : "top-full mt-1.5"
          }`}
        >
          <div className="space-y-0.5" role="listbox">
            {options.map((opt) => {
              const isSelected = opt.value === value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    onChange(opt.value);
                    setIsOpen(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs transition-all ${
                    isSelected
                      ? "bg-indigo-600 font-semibold text-white shadow-sm"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  }`}
                  role="option"
                  aria-selected={isSelected}
                >
                  <span className="truncate">{opt.label}</span>
                  <div className="flex items-center gap-2">
                    {opt.count !== undefined && (
                      <span
                        className={`font-mono text-[10px] ${
                          isSelected ? "text-indigo-200" : "text-slate-500"
                        }`}
                      >
                        ({opt.count})
                      </span>
                    )}
                    {isSelected && <Check className="h-3.5 w-3.5 text-white" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
