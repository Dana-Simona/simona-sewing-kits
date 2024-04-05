import { BasicColors } from '../enums/colors';

export interface OutfitVariations {
    id: string;
    itemId: string;
    color: BasicColors;
    pngSrc: string;
    x: number; //position on the model
    y: number;
}
