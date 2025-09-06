import { LayerType } from '../enums/garmentTypes';

export interface Layer {
	layerId: string;
	itemId: string | null;
	variationId: string | null;
	zIndex: number;
	category: LayerType;
}
