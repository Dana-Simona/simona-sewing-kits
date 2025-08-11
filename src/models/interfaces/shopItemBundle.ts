import { Tools } from './tools';
import { FabricTypes } from '../enums/fabricTypes';
import { GarmentTypes } from '../enums/garmentTypes';

export enum ShopItemsBundleParser {
	ID = 'id',
	TITLE = 'title',
	TOOLS_ID_NEEDED = 'tools_id_needed',
	FABRIC_TYPE = 'fabric_type',
	FABRIC_LENGTH = 'fabric_length',
	TAGS = 'tags',
	TYPE = 'type',
	IS_MODEST = 'is_modest',
	COLLECTION = 'collection',
	ITEM_IDS_PER_COLOR = 'item_ids_per_color',
	ADDITIONAL_IMAGES_SRC = 'additional_images_src',
	GENERAL_PRICE = 'general_price',
}

export interface ShopItemsBundle {
	[ShopItemsBundleParser.ID]: string;
	[ShopItemsBundleParser.TITLE]: string;
	[ShopItemsBundleParser.TOOLS_ID_NEEDED]: string[];
	[ShopItemsBundleParser.FABRIC_TYPE]: FabricTypes;
	[ShopItemsBundleParser.FABRIC_LENGTH]: {
		xs: number;
		s: number;
		m: number;
		l: number;
		xl: number;
		xxl: number;
		xxxl: number;
	};
	[ShopItemsBundleParser.TAGS]: {
		[ShopItemsBundleParser.TYPE]: GarmentTypes;
		[ShopItemsBundleParser.IS_MODEST]: boolean;
		[ShopItemsBundleParser.COLLECTION]: string;
	};
	[ShopItemsBundleParser.ITEM_IDS_PER_COLOR]: string[];
	[ShopItemsBundleParser.ADDITIONAL_IMAGES_SRC]?: string[];
	[ShopItemsBundleParser.GENERAL_PRICE]: number;
}

export const mockBundle: ShopItemsBundle = {
	id: '111',
	title: 'new sewing kit 1',
	tools_id_needed: [],
	fabric_type: FabricTypes.COTTON,
	fabric_length: {
		xs: 1,
		s: 2,
		m: 3,
		l: 4,
		xl: 5,
		xxl: 6,
		xxxl: 7,
	},
	tags: {
		type: GarmentTypes.DRESSES,
		is_modest: false,
		collection: 'aaaa',
	},
	item_ids_per_color: ['mockItem1', 'mockItem3', 'mockItem2'],
	general_price: 12,
};
