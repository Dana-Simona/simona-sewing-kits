import { Outfit, OutfitParser } from '@/models/interfaces/dbInterfaces/outfit';

import OutfitCard from './outfitCard/outfitCard';
import {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger,
} from '../ui/collapsible';

interface Props {
	outfits: Outfit[];
	title: string;
}

const OutfitsCatalog: React.FC<Props> = ({ outfits, title }) => {
	return (
		<div>
			<Collapsible defaultOpen>
				<CollapsibleTrigger className='w-full bg-gray-200 justify-center'>
					<div className='w-full bg-gray-200'>{title}</div>
				</CollapsibleTrigger>
				<CollapsibleContent className='grid grid-cols-2 my-10 mx-32 gap-20'>
					{outfits.map((outfit) => (
						<OutfitCard
							outfit={outfit}
							key={outfit[OutfitParser.ID]}
						/>
					))}
				</CollapsibleContent>
			</Collapsible>
		</div>
	);
};

export default OutfitsCatalog;
