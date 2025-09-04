export enum GarmentTypes {
	SHIRT = 'shirt',
	PANTS = 'pants',
	DRESS = 'dress',
	SKIRT = 'skirt',
	JACKET = 'jacket',
	SHORTS = 'shorts',
}

export enum LayerType {
	ACCESSORY = 'Accessory',
	DRESS = 'Dress',
	TOP = 'Top',
	BOTTOMS = 'Bottoms',
	LAYER_PIECE = 'Layer piece',
	SHOES = 'Shoes',
}

export enum GarmentTypeToLayerTypeParser {
	'pants' = 'Bottoms',
	'skirt' = 'Bottoms',
	'shorts' = 'Bottoms',
	'shirt' = 'Top',
	'dress' = 'Dress',
	'jacket' = 'Layer piece',
}

export const layerToGarmentTypeParser = (
	layerType: LayerType | undefined
): GarmentTypes[] => {
	switch (layerType) {
		case LayerType.BOTTOMS:
			return [
				GarmentTypes.PANTS,
				GarmentTypes.SHORTS,
				GarmentTypes.SKIRT,
			];
		case LayerType.TOP:
			return [GarmentTypes.SHIRT];
		case LayerType.DRESS:
			return [GarmentTypes.DRESS];
		case LayerType.LAYER_PIECE:
			return [GarmentTypes.JACKET];
		default:
			return [];
	}
};
