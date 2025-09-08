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

export const garmentTypeToLayerTypeParser = (
	garmentType: GarmentTypes | undefined
): LayerType => {
	switch (garmentType) {
		case GarmentTypes.PANTS:
			return LayerType.BOTTOMS;
		case GarmentTypes.JACKET:
			return LayerType.LAYER_PIECE;
		case GarmentTypes.DRESS:
			return LayerType.DRESS;
		case GarmentTypes.SHIRT:
			return LayerType.TOP;
		case GarmentTypes.SHORTS:
			return LayerType.BOTTOMS;
		case GarmentTypes.SKIRT:
			return LayerType.BOTTOMS;
		default:
			return LayerType.LAYER_PIECE;
	}
};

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
