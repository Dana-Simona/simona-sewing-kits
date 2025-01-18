import { BasicColors } from '../enums/colors';
import { GarmentStyles } from '../enums/garmentStyles';

export enum SewingKitItemParser {
	ID = 'id',
	BUNDLE_ID = 'bundleId',
	COLOR = 'color',
	CUSTOM_HEX = 'customHex',
	SRC = 'src',
	STYLE_TAGS = 'styleTags',
	OUTFIT_VARIATIONS_IDS = 'outfitVariationsIds',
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
	bundleId: '111',
	color: BasicColors.PINK,
	outfitVariationsIds: [],
	src: '/placeholders/outfitPic1.jpg',
	styleTags: [GarmentStyles.CUTE],
};

export const mockItem2: SewingKitItem = {
	id: '2',
	bundleId: '111',
	color: BasicColors.BLACK,
	outfitVariationsIds: [],
	src: '/placeholders/outfitPic2.jpg',
	styleTags: [GarmentStyles.GOTH],
};

export const mockItem3: SewingKitItem = {
	id: '3',
	bundleId: '111',
	color: BasicColors.GREEN,
	outfitVariationsIds: [],
	src: '/placeholders/outfitPic3.jpg',
	styleTags: [GarmentStyles.CUTE],
};

export const mockItem4: SewingKitItem = {
	id: '4',
	bundleId: '111',
	color: BasicColors.PINK,
	outfitVariationsIds: [],
	src: '/placeholders/outfitPic4.jpg',
	styleTags: [GarmentStyles.GOTH],
};

export const allMockItems = [mockItem1, mockItem2, mockItem3, mockItem4];
