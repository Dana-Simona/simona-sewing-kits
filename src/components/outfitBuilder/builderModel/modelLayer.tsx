'use client';
import { motion } from 'framer-motion';
import { Button } from '@/commons/button/button';
import { Layer } from '@/models/interfaces/layer';
import { useModelLayer } from './useModelLayer';
import { OutfitVariationsParser } from '@/models/interfaces/dbInterfaces/outfitVariations';

interface Props {
	layer: Layer;
	isActive: boolean;
	containerRef: React.RefObject<HTMLElement>;
}

const ModelLayer: React.FC<Props> = ({ layer, isActive, containerRef }) => {
	const {
		variations,
		imageUrl,
		isAdmin,
		scope,
		position,
		scale,
		handleDrag,
		handleWheel,
		handleSaveCoordinates,
		handleResetPosition,
	} = useModelLayer({ layer, isActive, containerRef });

	return (
		<div>
			{!!variations.length && (
				<motion.img
					src={
						imageUrl ||
						variations[0]?.[OutfitVariationsParser.PNG_SRC] ||
						'not found'
					}
					ref={scope}
					className='absolute w-72 top-0 left-0'
					drag={isAdmin && isActive}
					onDrag={handleDrag}
					onWheel={handleWheel}
					dragMomentum={false}
					dragConstraints={containerRef}
					initial={{
						x: position.left,
						y: position.top,
					}}
					animate={{ scale: scale }}
					style={{
						zIndex: layer.zIndex,
					}}
				/>
			)}
			{isActive && isAdmin && (
				<div className='absolute bottom-0 left-0 flex justify-between w-full px-10 items-center'>
					<span>
						x:{position.left}, y:{position.top} - scale: {scale}
					</span>
					<div>
						<Button onClick={handleResetPosition}>Reset</Button>
						<Button onClick={handleSaveCoordinates}>
							Save variation
						</Button>
					</div>
				</div>
			)}
		</div>
	);
};

export default ModelLayer;
