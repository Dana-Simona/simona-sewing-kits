import { SvgMorphInfo } from '../interfaces/svgMorphInfo';

export const favoritableCardBase =
	'M376 0H82C68.7452 0 58 10.7452 58 24V34C58 47.2548 47.2548 58 34 58H24C10.7452 58 0 68.7452 0 82V503C0 522.882 16.1177 539 36 539H376C395.882 539 412 522.882 412 503V36C412 16.1177 395.882 0 376 0Z';

export const favoritableCardWindUp =
	'M376 0H87C73.7452 0 63 10.7452 63 24V39C63 52.2548 52.2548 63 39 63H24C10.7452 63 0 73.7452 0 87V503C0 522.882 16.1177 539 36 539H376C395.882 539 412 522.882 412 503V36C412 16.1177 395.882 0 376 0Z';

export const favoritableCardPop =
	'M0.30032 40.5895C-2.66279 17.5085 16.7216 -2.27732 39.8585 0.212093L73.4901 3.83068H379.99C399.872 3.83068 415.99 19.9484 415.99 39.8307V506.831C415.99 526.713 399.872 542.831 379.99 542.831H39.9901C20.1078 542.831 3.99007 526.713 3.99007 506.831V69.3307L0.30032 40.5895Z';

export const FavoritableAnimation_hover: SvgMorphInfo[] = [
	{ path: favoritableCardBase, duration: 0.3, ease: 'easeOut' },
	{ path: favoritableCardWindUp },
];

export const FavoritableAnimation_leaveHover: SvgMorphInfo[] = [
	{ path: favoritableCardWindUp, duration: 0.3, ease: 'easeOut' },
	{ path: favoritableCardBase },
];

export const FavoritableAnimation_like: SvgMorphInfo[] = [
	{ path: favoritableCardBase, duration: 0.2 },
	{ path: favoritableCardWindUp, duration: 0.6 },
	{ path: favoritableCardPop, duration: 0.2 },
	{ path: favoritableCardWindUp, duration: 0.2 },
	{ path: favoritableCardBase },
];
