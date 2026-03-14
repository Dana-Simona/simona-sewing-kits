import { BasicColors } from '../../enums/colors';
import { GarmentStyles } from '../../enums/garmentStyles';

export enum ItemParser {
	ID = 'id',
	BUNDLE_ID = 'bundle_id',
	COLOR = 'color',
	SRC = 'src',
	STYLE_TAGS = 'style_tags',
	OUTFIT_VARIATIONS_IDS = 'outfit_variations_ids',
}

export interface Item {
	[ItemParser.ID]: string;
	[ItemParser.BUNDLE_ID]: string;
	[ItemParser.COLOR]: BasicColors;
	[ItemParser.SRC]: string;
	[ItemParser.STYLE_TAGS]: GarmentStyles;
	[ItemParser.OUTFIT_VARIATIONS_IDS]: string[];
}
