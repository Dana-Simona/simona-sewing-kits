'use client';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { URL_outfitBuilder_byItemId } from '@/models/utils/urlPaths';
import useItemIdsForOutfits from '@/models/utils/db/useItemIdForOutfits';
import {
	Bundle,
	BundleParser,
} from '@/models/interfaces/dbInterfaces/bundle';

import OutfitsCatalog from '../exploreOutfits/outfitsCatalog';
import {
	Item,
	ItemParser,
} from '@/models/interfaces/dbInterfaces/item';

const outfitInspoTitle = 'Outfit inspo';
const createYourOwnOutfit = 'Crate your own outfit';

interface Props {
	bundle: Bundle;
	selectedItem: Item;
}

const ViewOutfitInspo: React.FC<Props> = ({ bundle, selectedItem }) => {
	const itemIds: string[] = bundle[BundleParser.ITEM_IDS_PER_COLOR];
	const { data: outfits } = useItemIdsForOutfits(itemIds);

	return (
		<div className='flex flex-col items-center w-full gap-10'>
			<div
				className='flex justify-center items-center flex-col gap-5 w-full
					laptop:flex-row'
			>
				<h3 className='bg-secondary-color w-full flex justify-center p-5 rounded-full'>
					{outfitInspoTitle}
				</h3>
				<Link
					href={
						URL_outfitBuilder_byItemId +
						'/' +
						selectedItem?.[ItemParser.ID]
					}
				>
					<Button>+ {createYourOwnOutfit}</Button>
				</Link>
			</div>
			<div className='w-full'>
				{!!outfits ? (
					<></>
					// <OutfitsCatalog
					// 	outfits={outfits}
					// 	title={outfitInspoTitle}
					// />
				) : (
					<span>
						No one designed an outfit for this piece yet, Be the
						first to do so!
					</span>
				)}
			</div>
		</div>
	);
};

export default ViewOutfitInspo;
