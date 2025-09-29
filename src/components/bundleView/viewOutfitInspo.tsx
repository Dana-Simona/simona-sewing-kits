'use client';
import Link from 'next/link';

import { Button } from '@/commons/button/button';
import { URL_outfitBuilder_byKitId } from '@/models/utils/urlPaths';
import useKitIdsForOutfits from '@/models/utils/db/useKitIdForOutfits';
import {
	ShopItemsBundle,
	ShopItemsBundleParser,
} from '@/models/interfaces/dbInterfaces/shopItemBundle';

import OutfitsCatalog from '../exploreOutfits/outfitsCatalog';
import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/dbInterfaces/sewingKitItem';

const outfitInspoTitle = 'Outfit inspo';
const createYourOwnOutfit = 'Crate your own outfit';

interface Props {
	bundle: ShopItemsBundle;
	selectedKit: SewingKitItem;
}

const ViewOutfitInspo: React.FC<Props> = ({ bundle, selectedKit }) => {
	const kitIds: string[] = bundle[ShopItemsBundleParser.ITEM_IDS_PER_COLOR];
	const { data: outfits } = useKitIdsForOutfits(kitIds);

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
						URL_outfitBuilder_byKitId +
						'/' +
						selectedKit?.[SewingKitItemParser.ID]
					}
				>
					<Button>+ {createYourOwnOutfit}</Button>
				</Link>
			</div>
			<div className='w-full'>
				{!!outfits ? (
					<OutfitsCatalog
						outfits={outfits}
						title={outfitInspoTitle}
					/>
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
