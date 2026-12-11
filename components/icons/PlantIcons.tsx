import {
  Cherry,
  CloudSun,
  Droplet,
  Fence,
  Flower2,
  House,
  Leaf,
  Lightbulb,
  Palette,
  ShieldCheck,
  Shrub,
  Smile,
  Snowflake,
  Sprout,
  Sun,
  Tractor,
  TreeDeciduous,
  TreePalm,
  Trees,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

const categoryIcons: Record<string, LucideIcon> = {
  trees: TreeDeciduous,
  "fruit-plants": Cherry,
  "flowering-plants": Flower2,
  shrubs: Shrub,
  "seasonal-plants": Sun,
  "indoor-plants": House,
  "ornamental-plants": TreePalm,
};

type Props = { size?: number; className?: string; strokeWidth?: number };

/** The icon for a plant category. Pass no slug for "all plants". */
export function CategoryIcon({ slug, size = 20, strokeWidth = 1.8, className }: Props & { slug: string | null }) {
  const Icon = (slug && categoryIcons[slug]) || Trees;
  return <Icon size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" />;
}

/** Plant tags are free text, so match on key words. Unknown tags get a leaf. */
const tagIcons: [RegExp, LucideIcon][] = [
  [/tree/i, TreeDeciduous],
  [/full sun|summer/i, Sun],
  [/partial|shade/i, CloudSun],
  [/low light/i, Lightbulb],
  [/indoor/i, House],
  [/water/i, Droplet],
  [/winter/i, Snowflake],
  [/flower/i, Flower2],
  [/fruit/i, Cherry],
  [/hedge/i, Fence],
  [/fast/i, TrendingUp],
  [/hardy/i, ShieldCheck],
  [/easy|low care/i, Smile],
  [/pot|bed|climber/i, Sprout],
  [/farm|garden/i, Tractor],
  [/colour|color/i, Palette],
];

export function TagIcon({ tag, size = 20, strokeWidth = 1.8, className }: Props & { tag: string }) {
  const Icon = tagIcons.find(([re]) => re.test(tag))?.[1] ?? Leaf;
  return <Icon size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" />;
}
