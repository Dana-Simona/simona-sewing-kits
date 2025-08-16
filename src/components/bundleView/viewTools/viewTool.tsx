'use client';
import { Dispatch, SetStateAction, useEffect, useState } from 'react';

import { cn } from '@/lib/utils';
import { UsersParser } from '@/models/interfaces/user';
import { Tools, ToolsParser } from '@/models/interfaces/tools';
import { updateList } from '@/models/utils/commonFunctions/addOrRemoveFromList';

interface Props {
	tool: Tools;
	selectedToolsIds: string[];
	setSelectedToolsIds: Dispatch<SetStateAction<string[]>>;
	setAddedToolPrice: Dispatch<SetStateAction<number>>;
}

const toolOwnedChip = 'Already own';
const outOfStock = 'Out of stock';

const ViewTool: React.FC<Props> = ({
	tool,
	selectedToolsIds,
	setSelectedToolsIds,
	setAddedToolPrice,
}) => {
	const [toolsOwned, setToolsOwned] = useState<Tools[]>([]);
	const [isSelected, setIsSelected] = useState<boolean>(false);

	const isInStock = tool[ToolsParser.IN_STOCK] > 0;
	const isAlreadyOwned = toolsOwned?.some(
		(ownedTool) => ownedTool.id === tool.id
	);

	const handleToolClick = () => {
		const updatedTools = updateList(selectedToolsIds, tool[ToolsParser.ID]);
		setSelectedToolsIds(updatedTools);
		setIsSelected((prev) => !prev);

		const findIfSelected = updatedTools.some(
			(updatedTool) => updatedTool === tool[ToolsParser.ID]
		);
		setAddedToolPrice((prev) =>
			findIfSelected ? prev + toolPrice : prev - toolPrice
		);
	};

	useEffect(() => {
		const usersTools = JSON.parse(localStorage.getItem('User') || '{}');
		setToolsOwned(usersTools?.[UsersParser.OWNED_TOOLS]);

		const checkIfSelected = selectedToolsIds.some(
			(selectedToolId) => selectedToolId === tool[ToolsParser.ID]
		);
		setIsSelected(checkIfSelected);
	}, []);

	const toolPrice =
		tool[ToolsParser.BASE_PRICE] + tool[ToolsParser.MARKUP_PRICE];

	return (
		<div className='flex flex-col items-center gap-2 text-center'>
			{isAlreadyOwned && <div>{toolOwnedChip}</div>}
			{!isInStock && <span>{outOfStock}</span>}
			<img
				className={cn(
					isSelected
						? 'shadow-xl ring-4 ring-selectBlue shadow-selectBlue/30'
						: 'brightness-50 opacity-60',
					'rounded-3xl aspect-square transition-all w-full tablet:rounded-5xl',
					'laptop:rounded-3xl'
				)}
				onClick={handleToolClick}
				src={tool[ToolsParser.SRC]}
			/>
			<div className='flex flex-col justify-center items-center'>
				<span className='leading-4'>{tool[ToolsParser.TITLE]}</span>
				<span>+{toolPrice}$</span>
			</div>
		</div>
	);
};

export default ViewTool;
