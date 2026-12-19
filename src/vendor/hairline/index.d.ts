export type HairlineOptions = {
  intensity?: number;
  theme?: 'auto' | 'light' | 'dark';
  label?: string;
  onRead?: (text: string) => void;
  play?: boolean;
};
export type HairlineFigure = {update: (options: HairlineOptions) => void; destroy: () => void};
/** An online help page in layers: window, table of contents, topic and breadcrumbs. */
export function help(el: HTMLElement, options?: HairlineOptions): HairlineFigure;
/** Moves a figure as if the pointer were at pt (viewBox units, 400 x 320); null lets it go. */
export function steer(el: HTMLElement, pt: [number, number] | null): void;
