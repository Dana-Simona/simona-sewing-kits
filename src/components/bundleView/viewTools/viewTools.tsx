'use client';
import { Dispatch, SetStateAction, useEffect, useState } from 'react';

import useGetData from '@/models/utils/db/getData';
import { TableNames } from '@/models/interfaces/tableNames';
import { Tools, ToolsParser } from '@/models/interfaces/tools';
import {
	ShopItemsBundle,
	ShopItemsBundleParser,
} from '@/models/interfaces/shopItemBundle';

import ViewTool from './viewTool';

interface Props {
	bundle: ShopItemsBundle;
	selectedToolsIds: string[];
	setSelectedToolsIds: Dispatch<SetStateAction<string[]>>;
	setAddedToolPrice: Dispatch<SetStateAction<number>>;
}

const toolsTitle = 'Tools Needed For this Project:';
const toolsSubtitle = 'Select the tools you need';

const ViewTools: React.FC<Props> = ({
	bundle,
	selectedToolsIds,
	setSelectedToolsIds,
	setAddedToolPrice,
}) => {
	const toolsIds = bundle[ShopItemsBundleParser.TOOLS_ID_NEEDED];
	const [toolsNeeded, setToolsNeeded] = useState<Tools[]>([]);

	const { getData: getTools } = useGetData<Tools>(TableNames.TOOLS);

	useEffect(() => {
		const fetchNeededTools = async () => {
			const fetchTools = await getTools({
				where: { [ToolsParser.ID]: toolsIds },
			});
			const negotiableTools = fetchTools.filter(
				(tool) => tool[ToolsParser.IS_NEGOTIABLE] === true
			);
			setToolsNeeded(negotiableTools);
		};

		fetchNeededTools();
	}, [toolsIds]);

	return (
		<div
			className='laptop:row-span-full laptop:order-1 laptop:col-span-3
				laptop:row-start-1 laptop:bg-backgroundMain laptop:shadow-[-20px_-15px_33px_-22px_#0000002e] laptop:h-[85vh]
				laptop:ml-10 laptop:overflow-auto'
		>
			<div className='flex flex-col justify-center items-center my-10 text-center'>
				<h3
					className='w-full text-2xl tablet:text-3xl justify-center flex
						laptop:px-3 laptop:text-2xl'
				>
					{toolsTitle}
				</h3>
				<h5>{toolsSubtitle}</h5>
			</div>
			<div className='flex w-full justify-center items-center'>
				<div
					className='w-8/12 grid grid-cols-2 gap-5
						 laptop:gap-2 laptop:grid-cols-1'
				>
					{toolsNeeded.map((tool) => (
						<ViewTool
							tool={tool}
							selectedToolsIds={selectedToolsIds}
							setSelectedToolsIds={setSelectedToolsIds}
							setAddedToolPrice={setAddedToolPrice}
							key={tool[ToolsParser.ID]}
						/>
					))}
				</div>
			</div>
		</div>
	);
};

export default ViewTools;
