import { OrderItem } from './orderItem';

export enum OrderParser {
	ID = 'id',
	ITEMS = 'items',
	COUPON_CODE = 'coupon_code',
	TOTAL_PRICE = 'total_price',
	DATE = 'date',
	STATUS = 'status',
	TRACKING_CODE = 'tracking_code',
	DELIVERY_ADDRESS = 'delivery_address',
	IS_GIFT = 'is_gift',
}

export interface Order {
	[OrderParser.ID]: string;
	[OrderParser.ITEMS]: OrderItem[];
	[OrderParser.COUPON_CODE]: string;
	[OrderParser.TOTAL_PRICE]: number;
	[OrderParser.DATE]: Date;
	[OrderParser.STATUS]: string; //enum of statuses
	[OrderParser.TRACKING_CODE]: string;
	[OrderParser.DELIVERY_ADDRESS]: string;
	[OrderParser.IS_GIFT]: boolean;
}
