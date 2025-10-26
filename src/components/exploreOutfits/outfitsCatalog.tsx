import { Outfit, OutfitParser } from '@/models/interfaces/dbInterfaces/outfit';

import OutfitCard from './outfitCard/outfitCard';
import {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger,
} from '../ui/collapsible';
import CustomCatalog from '@/commons/customCatalog/customCatalog';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';

interface Props {
	userId: string;
	belongsTo: 'user' | 'others';
	title: string;
}

const renderOutfitCard = (outfit: Outfit): React.ReactElement => {
	return <OutfitCard outfit={outfit} />;
};

const OutfitsCatalog: React.FC<Props> = ({ title, userId, belongsTo }) => {
	const belongingClause = belongsTo === 'user' ? userId : { $not: userId };
	return (
		<div>
			<Collapsible defaultOpen>
				<CollapsibleTrigger className='w-full text-text-color justify-center'>
					<div className='w-full'>{title}</div>
				</CollapsibleTrigger>
				<CollapsibleContent className='grid grid-cols-2 my-10 mx-32 gap-20'>
					<CustomCatalog
						fetchFromTable={TableNames.OUTFITS}
						renderCard={renderOutfitCard}
						whereClause={{
							[OutfitParser.CREATOR_ID]: belongingClause,
						}}
					/>
				</CollapsibleContent>
			</Collapsible>
		</div>
	);
};

export default OutfitsCatalog;
