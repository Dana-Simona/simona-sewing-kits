'use client';
import useGetData from '@/models/utils/db/useGetData';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';
import {
	OutfitVariations,
	OutfitVariationsParser,
} from '@/models/interfaces/dbInterfaces/outfitVariations';
import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/dbInterfaces/sewingKitItem';
import {
	ShopItemsBundle,
	ShopItemsBundleParser,
} from '@/models/interfaces/dbInterfaces/shopItemBundle';

import OutfitItem from './outfitItem';

interface Props {
	variations: OutfitVariations[] | undefined;
}

const OutfitItemList: React.FC<Props> = ({ variations }) => {
	const kitIds = variations?.map(
		(variation) => variation[OutfitVariationsParser.ITEM_ID]
	);
	const { data: bundleIdsFromKits } = useGetData<SewingKitItem>(
		TableNames.SEWING_KIT_ITEMS,
		{
			where: {
				[SewingKitItemParser.ID]: kitIds,
			},
			returnFields: [SewingKitItemParser.BUNDLE_ID],
		}
	);

	const bundleIds = bundleIdsFromKits.map(
		(bundleId) => bundleId[SewingKitItemParser.BUNDLE_ID]
	);

	const { data: bundles } = useGetData<ShopItemsBundle>(
		TableNames.SHOP_ITEM_BUNDLES,
		{
			where: { [ShopItemsBundleParser.ID]: bundleIds },
			returnFields: [
				ShopItemsBundleParser.ID,
				ShopItemsBundleParser.TITLE,
			],
		}
	);

	return (
		<div className='flex flex-col justify-center gap-3 col-span-1'>
			{bundleIds.map((bundleId, index) => {
				const correspondingBundle = bundles?.find(
					(bundle) => bundle[ShopItemsBundleParser.ID] === bundleId
				);
				return (
					<>
						{!!correspondingBundle && (
							<OutfitItem
								bundle={correspondingBundle}
								key={
									correspondingBundle[
										ShopItemsBundleParser.ID
									] + index
								}
							/>
						)}
					</>
				);
			})}
		</div>
	);
};

export default OutfitItemList;
