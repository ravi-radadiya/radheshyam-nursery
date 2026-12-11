import { Search } from "lucide-react";

/** The search box on the dark catalogue head. */
export function PlantSearch({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <label className="flex min-h-11.5 w-full max-w-85 items-center gap-2.5 rounded-md border-[1.5px] border-white/25 bg-forest-2 px-3.5 focus-within:border-lime max-[640px]:max-w-none">
      <Search size={18} strokeWidth={1.9} className="shrink-0 text-mist-2" aria-hidden="true" />
      <span className="sr-only">Search plants</span>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by name"
        className="min-w-0 flex-1 text-base text-white outline-none placeholder:text-mist"
      />
    </label>
  );
}
