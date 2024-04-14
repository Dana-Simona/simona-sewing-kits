import { BasicColors } from '../enums/colors';
import { GarmentStyles } from '../enums/garmentStyles';

export interface SewingKitItem {
    id: string;
    bundleId: string;
    color: BasicColors;
    customHex?: string;
    src: string;
    styleTags: GarmentStyles[];
    outfitVariationsIds: string[]; //all the pieces that match the item and color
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
