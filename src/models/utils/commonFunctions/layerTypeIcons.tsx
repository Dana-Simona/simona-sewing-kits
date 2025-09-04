import { Footprints, Gem, Shirt } from 'lucide-react';

import { LayerType } from '@/models/enums/garmentTypes';

const layerIcons = (layerType: LayerType) => {
	switch (layerType) {
		case LayerType.ACCESSORY:
			return <Gem />;
		case LayerType.BOTTOMS:
			return <Shirt />;
		case LayerType.DRESS:
			return <Shirt />;
		case LayerType.LAYER_PIECE:
			return <Shirt />;
		case LayerType.SHOES:
			return <Footprints />;
		case LayerType.TOP:
			return <Shirt />;
		default:
			return <Shirt />;
	}
};
export default layerIcons;
