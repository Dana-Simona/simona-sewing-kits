import { GarmentStyles } from '@/models/enums/garmentStyles';

export interface StyleItem {
	name: string;
	src: string;
}

export const styleItems: StyleItem[] = Object.entries(GarmentStyles).map(([fileName, styleName]) => ({
	name: styleName,
	src: `/placeholders/walkAnimation/${fileName}.png`,
}));
