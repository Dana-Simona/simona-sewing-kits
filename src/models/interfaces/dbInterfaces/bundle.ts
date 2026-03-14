import { FabricTypes } from '../../enums/fabricTypes';
import { GarmentTypes } from '../../enums/garmentTypes';

export enum BundleParser {
	ID = 'id',
	TITLE = 'title',
	DESCRIPTION = 'description',
	TAGS = 'tags',
	TYPE = 'type',
	IS_MODEST = 'is_modest',
	COLLECTION = 'collection',
	ITEM_IDS_PER_COLOR = 'item_ids_per_color',
	ADDITIONAL_IMAGES_SRC = 'additional_images_src',
	GENERAL_PRICE = 'general_price',
}

export interface Bundle {
	[BundleParser.ID]: string;
	[BundleParser.TITLE]: string;
	[BundleParser.DESCRIPTION]: string;
	[BundleParser.TAGS]: {
		[BundleParser.TYPE]: GarmentTypes;
		[BundleParser.IS_MODEST]: boolean;
		[BundleParser.COLLECTION]: string;
	};
	[BundleParser.ITEM_IDS_PER_COLOR]: string[];
	[BundleParser.ADDITIONAL_IMAGES_SRC]?: string[];
	[BundleParser.GENERAL_PRICE]: number;
}
