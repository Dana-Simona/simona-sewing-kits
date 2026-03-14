import { BasicColors } from '../../enums/colors';

export enum OrderItemParser {
	ITEMS_ID = 'item_id',
	COLOR = 'color',
	SIZE = 'size',
	PRICE = 'price',
}

export interface OrderItem {
	[OrderItemParser.ITEMS_ID]: string;
	[OrderItemParser.COLOR]: BasicColors;
	[OrderItemParser.SIZE]: string;
	[OrderItemParser.PRICE]: number;
}
