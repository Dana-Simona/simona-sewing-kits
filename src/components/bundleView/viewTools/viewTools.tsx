'use client';
import { Dispatch, SetStateAction } from 'react';

import { Button } from '@/components/ui/button';
import { Tools, ToolsParser } from '@/models/interfaces/dbInterfaces/tools';

import ViewTool from './viewTool';
import { ToggleGroup } from '@/components/ui/toggle-group';

interface Props {
	selectedTools: Tools[];
	setSelectedTools: Dispatch<SetStateAction<Tools[]>>;
	setAddedToolPrice: Dispatch<SetStateAction<number>>;
	tools: Tools[];
}

const toolsTitle = 'Tools Needed \nFor this Project:';
const buttonLabel = 'Add selected tools to cart';

const ViewTools: React.FC<Props> = ({
	selectedTools,
	tools,
	setSelectedTools,
	setAddedToolPrice,
}) => {
	return (
		<div className='text-text-color flex flex-col gap-5 justify-center items-center mx-5'>
			<div className='flex flex-col justify-center items-center text-center'>
				<h3 className='w-full font-secondary text-3xl drop-shadow-glow whitespace-pre-line tablet:text-3xl justify-center flex laptop:px-3 laptop:text-2xl'>
					{toolsTitle}
				</h3>
			</div>
			<div className='flex w-full justify-center items-center'>
				<ToggleGroup
					type='multiple'
					className='grid grid-cols-3'
				>
					{tools.map((tool) => (
						<ViewTool
							tool={tool}
							selectedTools={selectedTools}
							setSelectedTools={setSelectedTools}
							setAddedToolPrice={setAddedToolPrice}
							key={tool[ToolsParser.ID]}
						/>
					))}
				</ToggleGroup>
			</div>
			<Button
				variant='secondary'
				className='w-full tracking-wide laptop:w-fit laptop:px-20'
				disabled={selectedTools.length == 0}
			>
				{buttonLabel}
			</Button>
		</div>
	);
};

export default ViewTools;
