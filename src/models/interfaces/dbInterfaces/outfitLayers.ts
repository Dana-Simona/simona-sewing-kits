export enum OutfitLayersParser {
	OUTFIT_ID = 'outfit_id',
	VARIATION_ID = 'variation_id',
}

export interface OutfitLayer {
	[OutfitLayersParser.OUTFIT_ID]: string;
	[OutfitLayersParser.VARIATION_ID]: string;
}
