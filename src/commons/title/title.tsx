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
		<div className='relative'>
			<div className={cn('w-full h-26 flex blur-xs', className)}>
				<div className='w-10 bg-linear-to-bl from-primary-color from-10% via-background-main' />
				<div className='w-full'>
					<div className='w-full h-10 bg-primary-color' />
					<div className='w-full h-20 bg-linear-to-b from-primary-color' />
				</div>
				<div className='w-10 bg-linear-to-br from-primary-color from-10% via-background-main' />
			</div>
			<h3
				className='font-main drop-shadow-glow text-text-color text-center text-4xl absolute 
                        bottom-11 mb-5 w-full'
			>
				{children}
			</h3>
		</div>
	);
};

export default TitleHighlight;
