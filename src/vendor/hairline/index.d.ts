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
/** A sitting British Shorthair: the head follows the pointer, a press makes it blink. */
export function cat(el: HTMLElement, options?: HairlineOptions): HairlineFigure;
/** A crooked stack moves over steps to a raised platform and stands there in order; x runs it from before to after. */
export function shift(el: HTMLElement, options?: HairlineOptions): HairlineFigure;
/** Moves a figure as if the pointer were at pt (viewBox units, 400 x 320); null lets it go. */
export function steer(el: HTMLElement, pt: [number, number] | null): void;
/** A hub and eight tiles on a grid: the tile under the pointer rises and its link turns solid. */
export function hub(el: HTMLElement, options?: HairlineOptions): HairlineFigure;
/** Twelve tiles lie crooked round a hub; as the pointer nears it they slide into a tree. */
export function settle(el: HTMLElement, options?: HairlineOptions): HairlineFigure;
/** Ten crooked lines of a file that the pointer formats. */
export function format(el: HTMLElement, options?: HairlineOptions): HairlineFigure;
/** A terminal window with its history in rows. */
export function terminal(el: HTMLElement, options?: HairlineOptions): HairlineFigure;
/** A tree of package tiles: the one touched rises, and every package that depends on it rises after it. */
export function rebuild(el: HTMLElement, options?: HairlineOptions): HairlineFigure;
