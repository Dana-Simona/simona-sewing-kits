import { BasicColors } from '../../enums/colors';

export enum OrderItemParser {
	SEWING_KIT_ID = 'sewing_kit_id',
	COLOR = 'color',
	SIZE = 'size',
	TOOLS = 'tools',
	PRICE = 'price',
}

export interface OrderItem {
	[OrderItemParser.SEWING_KIT_ID]: string;
	[OrderItemParser.COLOR]: BasicColors;
	[OrderItemParser.SIZE]: string;
	[OrderItemParser.TOOLS]: string[];
	[OrderItemParser.PRICE]: number;
}
