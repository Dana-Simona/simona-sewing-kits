import { OutfitVariations } from './outfitVariations';

export interface Outfit {
    id: string;
    layers: OutfitVariations[];
    creatorId: string;
    dateOfCreation: Date;
}