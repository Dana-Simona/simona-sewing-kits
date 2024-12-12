import { URL_freePatterns, URL_outfitBuilder, URL_outfitFinder, URL_sewingKits } from '@/models/utils/urlPaths';
import ActionPC from './actionPC';
import ActionExploreMore from './svgs/actionExploreMore';
import ActionFreeSewingPattern from './svgs/actionFreeSewingPattern';
import ActionOutfits from './svgs/actionOutfits';
import OutfitBuilderLabel from './svgs/outfitBuilderLabel';

const EXPLORE = 'Explore more';
const FREE_PATTERNS = 'Free sewing\npatterns';
const OUTFIT_BUILDER = '     Outfit \n                 builder';
const OUTFIT_FINDER = 'Find outfits';

const ActionsPC: React.FC = () => {
	return (
		<div
			className='flex gap-0 items-center p-0 scale-95 transition-all
					laptop:scale-100 laptop:p-10 laptop:gap-5'
		>
			<div className='flex flex-col gap-10'>
				<ActionPC
					href={URL_sewingKits}
					label={EXPLORE}
					svg={<ActionExploreMore imgSrc='/placeholders/outfitPic2.jpg' className='drop-shadow-2xl-white' />}
					labelClass='-right-32 top-14'
				/>
				<ActionPC
					href={URL_freePatterns}
					label={FREE_PATTERNS}
					svg={
						<ActionFreeSewingPattern
							imgSrc='/placeholders/freeSewingPatternsLanding.png'
							className='drop-shadow-2xl-white'
						/>
					}
					labelClass='bottom-0 left-0 w-56'
				/>
			</div>
			<ActionPC
				href={URL_outfitFinder}
				label={OUTFIT_FINDER}
				svg={<ActionOutfits imgSrc='/placeholders/outfitPic3.jpg' className='drop-shadow-2xl-white' />}
				labelClass='right-5 -bottom-16'
				svgSecondLabel={{
					svg: <OutfitBuilderLabel label={OUTFIT_BUILDER} className='absolute bottom-16 laptop:bottom-[6.3rem] transition-all' />,
					href: URL_outfitBuilder,
				}}
			/>
		</div>
	);
};

export default ActionsPC;
