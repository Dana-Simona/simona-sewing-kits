import { Easing } from 'framer-motion';

export interface SvgMorphInfo {
	path: string;
	duration?: number;
	ease?: Easing | Easing[] | undefined;
}

export type SvgMorphType = SvgMorphInfo[] | string;
