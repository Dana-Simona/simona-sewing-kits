import { BasicColors } from '../../enums/colors';

export enum OutfitVariationsParser {
	ID = 'id',
	ITEM_ID = 'item_id',
	COLOR = 'color',
	PNG_SRC = 'png_src',
	X = 'x',
	Y = 'y',
}

export interface OutfitVariations {
	[OutfitVariationsParser.ID]: string;
	[OutfitVariationsParser.ITEM_ID]: string;
	[OutfitVariationsParser.COLOR]: BasicColors;
	[OutfitVariationsParser.PNG_SRC]: string;
	[OutfitVariationsParser.X]: number;
	[OutfitVariationsParser.Y]: number;
}
