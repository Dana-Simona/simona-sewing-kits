import { OutfitVariations } from './outfitVariations';

export enum OutfitParser {
	ID = 'id',
	LAYERS = 'layers',
	CREATOR_ID = 'creator_id',
	DATE_OF_CREATION = 'date_of_creation',
}

export interface Outfit {
	[OutfitParser.ID]: string;
	[OutfitParser.LAYERS]: OutfitVariations[];
	[OutfitParser.CREATOR_ID]: string;
	[OutfitParser.DATE_OF_CREATION]: Date;
}
