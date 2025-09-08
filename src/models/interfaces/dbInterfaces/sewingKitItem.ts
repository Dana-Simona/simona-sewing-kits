import { BasicColors } from '../../enums/colors';
import { GarmentStyles } from '../../enums/garmentStyles';

export enum SewingKitItemParser {
	ID = 'id',
	BUNDLE_ID = 'bundle_id',
	COLOR = 'color',
	CUSTOM_HEX = 'custom_hex',
	SRC = 'src',
	STYLE_TAGS = 'style_tags',
	OUTFIT_VARIATIONS_IDS = 'outfit_variations_ids',
}

export interface SewingKitItem {
	[SewingKitItemParser.ID]: string;
	[SewingKitItemParser.BUNDLE_ID]: string;
	[SewingKitItemParser.COLOR]: BasicColors;
	[SewingKitItemParser.CUSTOM_HEX]?: string;
	[SewingKitItemParser.SRC]: string;
	[SewingKitItemParser.STYLE_TAGS]: GarmentStyles;
	[SewingKitItemParser.OUTFIT_VARIATIONS_IDS]: string[];
}
