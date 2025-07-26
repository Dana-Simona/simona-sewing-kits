'use client';
import { URL_outfitBuilder, URL_outfitFinder } from '@/models/utils/urlPaths';

import ActionPC from './actionPC';
import OutfitBuilderLabel from './svgs/outfitBuilderLabel';
import { OutfitPaths } from '../../../../models/paths/landingPagePaths';

const OUTFIT_BUILDER = '     Outfit \n                 builder';
const OUTFIT_FINDER = 'Find outfits';

interface Props {
	customKey: string;
}

const OutfitAction: React.FC<Props> = ({ customKey }) => {
	return (
		<ActionPC
			imgSrc='/placeholders/outfitPic3.jpg'
			href={URL_outfitFinder}
			label={OUTFIT_FINDER}
			labelClass='right-5 -bottom-16'
			svgSecondLabel={{
				svg: (
					<OutfitBuilderLabel label={OUTFIT_BUILDER} className='absolute -bottom-16 left-5 transition-all' />
				),
				href: URL_outfitBuilder,
			}}
			paths={OutfitPaths}
			viewBox='424 223'
			customKey={customKey}
		/>
	);
};

export default OutfitAction;
