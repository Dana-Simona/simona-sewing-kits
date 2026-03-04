'use client';
import { xorBy } from 'lodash';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import { Dispatch, SetStateAction, useEffect, useState } from 'react';

import { cn } from '@/lib/utils';
import { ToggleGroupItem } from '@/components/ui/toggle-group';
import { UsersParser } from '@/models/interfaces/dbInterfaces/user';
import { Tools, ToolsParser } from '@/models/interfaces/dbInterfaces/tools';

interface Props {
	tool: Tools;
	selectedTools: Tools[];
	setSelectedTools: Dispatch<SetStateAction<Tools[]>>;
	setAddedToolPrice: Dispatch<SetStateAction<number>>;
}

const toolOwnedChip = 'Already own';
const outOfStock = 'Out of stock';

const ViewTool: React.FC<Props> = ({
	tool,
	selectedTools,
	setSelectedTools,
	setAddedToolPrice,
}) => {
	const [toolsOwned, setToolsOwned] = useState<Tools[]>([]);
	const [isSelected, setIsSelected] = useState<boolean>(false);

	const isInStock = tool[ToolsParser.IN_STOCK] > 0;
	const isAlreadyOwned = toolsOwned?.some(
		(ownedTool) => ownedTool.id === tool.id
	);

	const handleToolClick = () => {
		const updatedTools = xorBy(selectedTools, [tool], 'id');
		setSelectedTools(updatedTools);
		setIsSelected((prev) => !prev);

		const checkIfSelected = updatedTools.some(
			(updatedTool) =>
				updatedTool[ToolsParser.ID] === tool[ToolsParser.ID]
		);
		setAddedToolPrice((prev) =>
			checkIfSelected ? prev + toolPrice : prev - toolPrice
		);
	};

	useEffect(() => {
		const usersTools = JSON.parse(localStorage.getItem('User') || '{}');
		setToolsOwned(usersTools?.[UsersParser.OWNED_TOOLS]);

		const checkIfSelected = selectedTools.some(
			(selectedTool) =>
				selectedTool[ToolsParser.ID] === tool[ToolsParser.ID]
		);
		setIsSelected(checkIfSelected);
	}, []);

	const toolPrice = tool[ToolsParser.MARKUP_PRICE];
	const borderRadius = 'rounded-3xl';

	return (
		<ToggleGroupItem
			value={tool[ToolsParser.ID]}
			className='flex flex-col items-center gap-2 text-center w-full h-full p-0'
			onClick={handleToolClick}
			variant='default'
		>
			{isAlreadyOwned && <div>{toolOwnedChip}</div>}
			{!isInStock && <span>{outOfStock}</span>}
			<div
				className={cn(
					isSelected &&
						'shadow-xl ring-4 ring-text-color drop-shadow-glow/40',
					'relative aspect-square transition-all w-full h-full laptop:max-w-[10vw] min-w-20 max-w-[20vw]',
					borderRadius
				)}
			>
				<img
					className={cn(borderRadius, 'w-full h-full')}
					src={tool[ToolsParser.SRC]}
				/>
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: isSelected ? 1 : 0 }}
					className={cn(
						'absolute flex justify-center items-center w-full h-full bg-blue-800/60 top-0 left-0',
						borderRadius
					)}
				>
					<motion.div
						animate={{
							scale: isSelected ? 1 : 0,
							transition: {
								type: 'spring',
								stiffness: 500,
								damping: 20,
								delay: 0.1,
							},
						}}
					>
						<CheckCircle className='text-white rounded-full size-14' />
					</motion.div>
				</motion.div>
			</div>
			<div className='flex flex-col justify-between items-center h-full tracking-wide'>
				<span className='leading-4 font-secondary text-lg'>
					{tool[ToolsParser.TITLE]}
				</span>
				<span className='font-secondary -ml-2 text-xl scale-60'>
					+ ${toolPrice.toFixed(2)}
				</span>
			</div>
		</ToggleGroupItem>
	);
};

export default ViewTool;
