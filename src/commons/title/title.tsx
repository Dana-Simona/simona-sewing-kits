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
			<div className={cn('w-full h-26 flex blur-sm', className)}>
				<div className='w-10 bg-gradient-to-bl from-primaryColor from-10% via-backgroundMain' />
				<div className='w-full'>
					<div className='w-full h-10 bg-primaryColor' />
					<div className='w-full h-20 bg-gradient-to-b from-primaryColor' />
				</div>
				<div className='w-10 bg-gradient-to-br from-primaryColor from-10% via-backgroundMain' />
			</div>
			<h3
				className='font-main drop-shadow-glow text-textColor text-center text-4xl absolute 
                        bottom-11 mb-5 w-full'
			>
				{children}
			</h3>
		</div>
	);
};

export default TitleHighlight;
