import { BasicColors } from '../enums/colors';
import { FabricTypes } from '../enums/fabricTypes';

export const findFabricInTools = (
	bundleFabric: FabricTypes,
	fabricColor: BasicColors
) => {
	return 'fab-' + bundleFabric + fabricColor;
};
