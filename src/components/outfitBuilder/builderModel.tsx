import { ResizablePanel } from '../ui/resizable';

const BuilderModel: React.FC = () => {
	return (
		<ResizablePanel
			defaultSize={40}
			minSize={37}
			className='flex justify-center items-center'
		>
			<img
				src='/outfits/model.png'
				className='h-full object-cover'
			/>
		</ResizablePanel>
	);
};

export default BuilderModel;
