import { cn } from '@/lib/utils';
import MainTitle from './mainTitle';

const MAIN_TITLE = 'SIMONA';

interface Props {
	foreground?: boolean;
}

const TitleBackground: React.FC<Props> = ({ foreground }) => {
	const numOfTitles = 6;
	return (
		<div
			className={cn(
				'flex flex-col absolute top-0 left-0 font-main w-full text-[21vw]',
				'leading-normal text-[#610B21] select-none',
				'tablet:text-[15vw] tablet:leading-[15rem]',
				foreground ? 'z-30 text-transparent' : 'z-10'
			)}
		>
			{[...Array(numOfTitles).keys()].map((index) =>
				index === 2 ? (
					<MainTitle
						key={index}
						foreground={foreground}
					/>
				) : (
					<span key={index}>{MAIN_TITLE}</span>
				)
			)}
		</div>
	);
};

export default TitleBackground;
