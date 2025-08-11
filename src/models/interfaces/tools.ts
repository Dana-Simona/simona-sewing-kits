export enum ToolsParser {
	ID = 'id',
	TITLE = 'title',
	BASE_PRICE = 'base_price',
	MARKUP_PRICE = 'markup_price',
	SRC = 'src',
	IS_NEGOTIABLE = 'is_negotiable',
	IN_STOCK = 'in_stock',
	ORDER_LINK = 'order_link',
}

export interface Tools {
	[ToolsParser.ID]: string;
	[ToolsParser.TITLE]: string;
	[ToolsParser.BASE_PRICE]: number;
	[ToolsParser.MARKUP_PRICE]: number;
	[ToolsParser.SRC]?: string;
	[ToolsParser.IS_NEGOTIABLE]: boolean;
	[ToolsParser.IN_STOCK]: number;
	[ToolsParser.ORDER_LINK]: string;
}
