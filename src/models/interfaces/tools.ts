export enum ToolsParser {
	ID = 'number',
	TITLE = 'title',
	BASE_PRICE = 'base_price',
	MARKUP_PRICE = 'markup_price',
	SRC = 'src',
	IS_NEGOTIABLE = 'is_negotiable',
	IN_STOCK = 'in_stock',
	ORDER_LINK = 'order_link',
}

export interface Tools {
	id: number; //increment
	title: string;
	basePrice: number;
	markupPrice: number;
	src?: string;
	isNegotiable: boolean;
	inStock: number;
	orderLink: string;
}
