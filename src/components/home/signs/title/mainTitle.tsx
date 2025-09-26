import { cn } from '@/lib/utils';

const MAIN_TITLE = 'SIMONA';

interface Props {
	foreground?: boolean;
}

const MainTitle: React.FC<Props> = ({ foreground }) => {
	return (
		<span
			className={cn(
				'text-white',
				foreground && 'text-outline-lite tablet:text-outline relative'
			)}
		>
			{MAIN_TITLE}
			{foreground && (
				<span
					className={cn(
						'text-white',
						'text-outline-glow absolute left-0 top-0'
					)}
				>
					{MAIN_TITLE}
				</span>
			)}
		</span>
	);
};

export default MainTitle;
