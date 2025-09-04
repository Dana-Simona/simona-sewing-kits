import { BasicColors } from '../../enums/colors';
import { GarmentStyles } from '../../enums/garmentStyles';

export enum SewingKitItemParser {
	ID = 'id',
	BUNDLE_ID = 'bundle_id',
	COLOR = 'color',
	CUSTOM_HEX = 'custom_hex',
	SRC = 'src',
	STYLE_TAGS = 'style_tags',
	OUTFIT_VARIATIONS_IDS = 'outfit_variations_ids',
}

export interface SewingKitItem {
	[SewingKitItemParser.ID]: string;
	[SewingKitItemParser.BUNDLE_ID]: string;
	[SewingKitItemParser.COLOR]: BasicColors;
	[SewingKitItemParser.CUSTOM_HEX]?: string;
	[SewingKitItemParser.SRC]: string;
	[SewingKitItemParser.STYLE_TAGS]: GarmentStyles[];
	[SewingKitItemParser.OUTFIT_VARIATIONS_IDS]: string[]; //all the pieces that match the item and color
}

export const mockItem1: SewingKitItem = {
	id: '1',
	bundle_id: '111',
	color: BasicColors.PINK,
	outfit_variations_ids: [],
	src: '/placeholders/outfitPic1.jpg',
	style_tags: [GarmentStyles.CUTE],
};

export const mockItem2: SewingKitItem = {
	id: '2',
	bundle_id: '111',
	color: BasicColors.BLACK,
	outfit_variations_ids: [],
	src: '/placeholders/outfitPic2.jpg',
	style_tags: [GarmentStyles.GOTH],
};

export const mockItem3: SewingKitItem = {
	id: '3',
	bundle_id: '111',
	color: BasicColors.GREEN,
	outfit_variations_ids: [],
	src: '/placeholders/outfitPic3.jpg',
	style_tags: [GarmentStyles.CUTE],
};

export const mockItem4: SewingKitItem = {
	id: '4',
	bundle_id: '111',
	color: BasicColors.PINK,
	outfit_variations_ids: [],
	src: '/placeholders/outfitPic4.jpg',
	style_tags: [GarmentStyles.GOTH],
};

export const allMockItems = [mockItem1, mockItem2, mockItem3, mockItem4];
