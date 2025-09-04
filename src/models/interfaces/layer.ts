import { LayerType } from '../enums/garmentTypes';

export interface Layer {
	layerId: string;
	itemId: string | null;
	variationId: string | null;
	src: string | null;
	x: number;
	y: number;
	zIndex: number;
	category: LayerType;
}
