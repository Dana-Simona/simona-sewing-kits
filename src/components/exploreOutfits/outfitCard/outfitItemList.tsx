'use client';
import useGetData from '@/models/utils/db/useGetData';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';
import {
	OutfitVariations,
	OutfitVariationsParser,
} from '@/models/interfaces/dbInterfaces/outfitVariations';
import {
	Item,
	ItemParser,
} from '@/models/interfaces/dbInterfaces/item';
import {
	Bundle,
	BundleParser,
} from '@/models/interfaces/dbInterfaces/bundle';

import OutfitItem from './outfitItem';

interface Props {
	variations: OutfitVariations[] | undefined;
}

const OutfitItemList: React.FC<Props> = ({ variations }) => {
	const itemIds = variations?.map(
		(variation) => variation[OutfitVariationsParser.ITEM_ID]
	);
	const { data: bundleIdsFromItems } = useGetData<Item>(
		TableNames.ITEMS,
		{
			where: {
				[ItemParser.ID]: itemIds,
			},
			returnFields: [ItemParser.BUNDLE_ID],
		}
	);

	const bundleIds = bundleIdsFromItems.map(
		(bundleId) => bundleId[ItemParser.BUNDLE_ID]
	);

	const { data: bundles } = useGetData<Bundle>(
		TableNames.BUNDLES,
		{
			where: { [BundleParser.ID]: bundleIds },
			returnFields: [
				BundleParser.ID,
				BundleParser.TITLE,
			],
		}
	);

	return (
		<div className='flex flex-col justify-center gap-3 col-span-1'>
			{bundleIds.map((bundleId, index) => {
				const correspondingBundle = bundles?.find(
					(bundle) => bundle[BundleParser.ID] === bundleId
				);
				return (
					<>
						{!!correspondingBundle && (
							<OutfitItem
								bundle={correspondingBundle}
								key={
									correspondingBundle[
										BundleParser.ID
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
