import { BasicColors } from '../enums/colors';

export interface OrderItem {
    sewingKitId: string;
    color: BasicColors;
    size: string;
    tools: string[];
    price: number;
}
