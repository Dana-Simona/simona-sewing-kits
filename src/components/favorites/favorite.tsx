'use client';
import useBundle from '@/models/utils/db/useBundle';
import {
	Item,
	ItemParser,
} from '@/models/interfaces/dbInterfaces/item';

import BundleCard from '../browse/items/bundleCard';

interface Props {
	item: Item;
}

const Favorite: React.FC<Props> = ({ item }) => {
	const { data: bundle } = useBundle(item[ItemParser.BUNDLE_ID]);

	return (
		<div key={item[ItemParser.ID]}>
			{bundle ? (
				<BundleCard
					bundle={bundle}
					filterByItemId={[item[ItemParser.ID]]}
				/>
			) : (
				<span>Error - bundle not found</span>
			)}
		</div>
	);
};

export default Favorite;
