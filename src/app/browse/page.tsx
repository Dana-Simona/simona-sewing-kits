'use client';
import { useState } from 'react';

import Banner from '@/components/browse/banner';
import TitleHighlight from '@/commons/title/title';
import { BasicColors } from '@/models/enums/colors';
import Filters from '@/components/browse/filters/filters';
import PcHeader from '@/commons/header/pcHeader/pcHeader';
import BrowseItems from '@/components/browse/browseItems';
import { GarmentTypes } from '@/models/enums/garmentTypes';
import PhoneFooter from '@/commons/phoneFooter/phoneFooter';
import { GarmentStyles } from '@/models/enums/garmentStyles';

const title = 'All sewing kits';

const Browse: React.FC = () => {
	const [types, setTypes] = useState<GarmentTypes[]>([]);
	const [styles, setStyles] = useState<GarmentStyles[]>([]);
	const [colors, setColors] = useState<BasicColors[]>([]);
	const [isModest, setIsModest] = useState<boolean>(false);

	return (
		<div className='flex flex-col'>
			<PcHeader />
			<Banner />
			<TitleHighlight className='-mt-20 mb-10 h-36'>
				{title}
			</TitleHighlight>
			<Filters
				isModest={isModest}
				setIsModest={setIsModest}
				types={types}
				setTypes={setTypes}
				styles={styles}
				setStyles={setStyles}
				colors={colors}
				setColors={setColors}
			/>
			<BrowseItems
				isModest={isModest}
				types={types}
				styles={styles}
				colors={colors}
				isLikable
			/>
			<PhoneFooter />
		</div>
	);
};

export default Browse;
