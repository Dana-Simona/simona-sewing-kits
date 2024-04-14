import { Tools } from './tools';
import { FabricTypes } from '../enums/fabricTypes';
import { GarmentTypes } from '../enums/garmentTypes';
import { SewingKitItem, mockItem1, mockItem2, mockItem3 } from './sewingKitItem';

export interface ShopItemsBundle {
    id: string;
    title: string;
    toolsNeeded: Tools[];
    fabricType: FabricTypes;
    fabricLength: {
        xs: number;
        s: number;
        m: number;
        l: number;
        xl: number;
        xxl: number;
        xxxl: number;
    };
    tags: {
        type: GarmentTypes;
        isModest: boolean;
        collection: string;
    };
    colors: SewingKitItem[];
    additionalImagesSrc?: string[];
}

export const mockSewingKit = {
    id: '111',
    title: 'new sewing kit 1',
    toolsNeeded: [],
    fabricType: FabricTypes.COTTON,
    fabricLength: {
        xs: 1,
        s: 2,
        m: 3,
        l: 4,
        xl: 5,
        xxl: 6,
        xxxl: 7,
    },
    tags: {
        type: GarmentTypes.DRESS,
        isModest: false,
        collection: 'aaaa',
    },
    colors: [mockItem1, mockItem2, mockItem3],
};
