import { BasicColors } from '../../enums/colors';

export enum OutfitVariationsParser {
	ID = 'id',
	ITEM_ID = 'item_id',
	PNG_SRC = 'png_src',
	X = 'x',
	Y = 'y',
	SCALE = 'scale',
}

export interface OutfitVariations {
	[OutfitVariationsParser.ID]: string;
	[OutfitVariationsParser.ITEM_ID]: string;
	[OutfitVariationsParser.PNG_SRC]: string;
	[OutfitVariationsParser.X]: number;
	[OutfitVariationsParser.Y]: number;
	[OutfitVariationsParser.SCALE]: number;
}
