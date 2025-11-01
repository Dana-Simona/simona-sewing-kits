'use client';
import CircledItems from '@/commons/circledItems/circledItems';
import { cn } from '@/lib/utils';
import { motion, Variants } from 'framer-motion';

const ringClass =
	'ring ring-text-color/30 border-text-color/30 aspect-square absolute w-full rounded-full';

const renderDecorativeCircles = () => {
	return (
		<div
			className={cn(ringClass, 'size-6 -translate-3')}
			style={{ scale: Math.random() }}
		/>
	);
};

const DecorativeSpinningCircles: React.FC = () => {
	return (
		<motion.div
			className='w-8/10 absolute right-0 aspect-square justify-center items-center flex overflow-hidden'
			animate={{ rotate: 360 }}
			transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
		>
			<div className={cn(ringClass, 'scale-60 ring-2')} />
			<div className={cn(ringClass, 'scale-90 ring-2')} />
			<div className={cn(ringClass, 'scale-95')} />
			<div
				className={cn(
					ringClass,
					'scale-115 ring-0 border-3 border-dotted'
				)}
			/>
			<motion.div
				animate={{ rotate: -360 }}
				transition={{ duration: 100, repeat: Infinity, ease: 'linear' }}
			>
				<CircledItems
					items={[...Array(5)]}
					element={renderDecorativeCircles}
					radius={'21vw'}
					containerClassName='absolute w-full h-full'
				/>
			</motion.div>

			<motion.div
				animate={{ rotate: 360 }}
				transition={{ duration: 110, repeat: Infinity, ease: 'linear' }}
			>
				<CircledItems
					items={[...Array(5)]}
					element={renderDecorativeCircles}
					radius={'22vw'}
					startDegree={5}
					endDegree={365}
					containerClassName='absolute w-full h-full'
				/>
			</motion.div>

			<motion.div
				animate={{ rotate: -360 }}
				transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
			>
				<CircledItems
					items={[...Array(6)]}
					element={renderDecorativeCircles}
					radius={'33vw'}
					containerClassName='absolute w-full h-full'
				/>
			</motion.div>

			<motion.div
				animate={{ rotate: 360 }}
				transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
			>
				<CircledItems
					items={[...Array(6)]}
					element={renderDecorativeCircles}
					radius={'33vw'}
					startDegree={5}
					endDegree={365}
					containerClassName='absolute w-full h-full'
				/>
			</motion.div>
		</motion.div>
	);
};

export default DecorativeSpinningCircles;
