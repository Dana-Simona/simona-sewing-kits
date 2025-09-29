'use client';
import { Dispatch, SetStateAction } from 'react';

import { Tools, ToolsParser } from '@/models/interfaces/dbInterfaces/tools';

import ViewTool from './viewTool';

interface Props {
	selectedTools: Tools[];
	setSelectedTools: Dispatch<SetStateAction<Tools[]>>;
	setAddedToolPrice: Dispatch<SetStateAction<number>>;
	tools: Tools[];
}

const toolsTitle = 'Tools Needed For this Project:';
const toolsSubtitle = 'Select the tools you need';

const ViewTools: React.FC<Props> = ({
	selectedTools,
	tools,
	setSelectedTools,
	setAddedToolPrice,
}) => {
	return (
		<div
			className='laptop:row-span-full laptop:order-1 laptop:col-span-3
				laptop:row-start-1 laptop:bg-background-main laptop:shadow-[-20px_-15px_33px_-22px_#0000002e] laptop:h-[85vh]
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
					{tools.map((tool) => (
						<ViewTool
							tool={tool}
							selectedTools={selectedTools}
							setSelectedTools={setSelectedTools}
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
