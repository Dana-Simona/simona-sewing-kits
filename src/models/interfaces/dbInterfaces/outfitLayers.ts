export enum OutfitLayersParser {
	outfitId = 'outfit_id',
	variation_id = 'variation_id',
}

export interface OutfitLayer {
	[OutfitLayersParser.outfitId]: string;
	[OutfitLayersParser.variation_id]: string;
}
