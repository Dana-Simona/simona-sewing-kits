import { BasicColors } from '../enums/colors';
import { GarmentStyles } from '../enums/garmentStyles';

export interface Item {
    id: string;
    color: BasicColors;
    customHex?: string;
    src: string;
    styleTags: GarmentStyles[];
    outfitVariationsIds: string[]; //all the pieces that match the item and color
}

export const mockItem1: Item = {
    id: '1',
    color: BasicColors.PINK,
    outfitVariationsIds: [],
    src: '/placeholders/outfitPic1.jpg',
    styleTags: [GarmentStyles.CUTE],
};

export const mockItem2: Item = {
    id: '2',
    color: BasicColors.BLACK,
    outfitVariationsIds: [],
    src: '/placeholders/outfitPic2.jpg',
    styleTags: [GarmentStyles.GOTH],
};

export const mockItem3: Item = {
    id: '3',
    color: BasicColors.GREEN,
    outfitVariationsIds: [],
    src: '/placeholders/outfitPic3.jpg',
    styleTags: [GarmentStyles.CUTE],
};

export const mockItem4: Item = {
    id: '4',
    color: BasicColors.PINK,
    outfitVariationsIds: [],
    src: '/placeholders/outfitPic4.jpg',
    styleTags: [GarmentStyles.GOTH],
};

export const allMockItems = [mockItem1, mockItem2, mockItem3, mockItem4];
