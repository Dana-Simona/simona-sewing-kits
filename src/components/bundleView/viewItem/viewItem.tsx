'use client';
import { Dispatch, SetStateAction } from 'react';

import { cn } from '@/lib/utils';
import { Item } from '@/models/interfaces/dbInterfaces/item';
import {
	Bundle,
	BundleParser,
} from '@/models/interfaces/dbInterfaces/bundle';

import ViewTitle from '../viewTitle';
import ViewColors from '../viewColors';
import ViewGallery from '../viewGallery';
import ViewPicture from '../viewPicture';

interface Props {
	shownImageSrc: string;
	items: Item[];
	bundle: Bundle;
	selectedItems: Item;
	setShownImageSrc: Dispatch<SetStateAction<string>>;
	setSelectedItems: Dispatch<SetStateAction<Item>>;
	className?: string;
}

const ViewItem: React.FC<Props> = ({
	bundle,
	shownImageSrc,
	items,
	setShownImageSrc,
	selectedItems,
	setSelectedItems,
	className,
}) => {
	return (
		<div
			className={cn(
				'mx-10 flex flex-col gap-5 items-start justify-center laptop:p-10',
				className
			)}
		>
			<ViewTitle title={bundle[BundleParser.TITLE]} />
			<div className='contents laptop:flex laptop:flex-row-reverse w-full laptop:gap-4'>
				<div className='flex flex-col'>
					<ViewColors
						layout='circleDeco'
						items={items}
						selectedItems={selectedItems}
						setSelectedItems={setSelectedItems}
						setShownImageSrc={setShownImageSrc}
					>
						<ViewPicture shownImageSrc={shownImageSrc} />
					</ViewColors>
				</div>
				<ViewGallery
					bundle={bundle}
					items={items}
					setShownImageSrc={setShownImageSrc}
					shownImageSrc={shownImageSrc}
				/>
			</div>
		</div>
	);
};

export default ViewItem;
