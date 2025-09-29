import { cn } from '@/lib/utils';
import { PropsWithChildren } from 'react';

interface Props {
	className?: string;
}

const TitleHighlight: React.FC<PropsWithChildren & Props> = ({
	children,
	className,
}) => {
	return (
		<div className='relative z-20'>
			<div className={cn('w-full h-26 flex blur-xs', className)}>
				<div className='w-10 bg-linear-[-110deg] from-primary-color from-20% via-background-main' />
				<div className='w-full'>
					<div className='w-full h-[40%] bg-primary-color' />
					<div className='w-full h-[60%] bg-linear-to-b from-primary-color' />
				</div>
				<div className='w-10 bg-linear-[110deg] from-primary-color from-20% via-background-main' />
			</div>
			<h3
				className='font-main drop-shadow-glow text-text-color text-center text-4xl absolute 
                        bottom-10 w-full'
			>
				{children}
			</h3>
		</div>
	);
};

export default TitleHighlight;
