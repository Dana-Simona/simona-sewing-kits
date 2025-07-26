interface Props {
	title: string;
}

const CardTitle: React.FC<Props> = ({ title }) => {
	return (
		<div
			className='w-[123px] tablet:w-[350px] bg-[#00000057] tablet:h-10 absolute flex items-center justify-center rounded-t-lg
			tablet:rounded-tr-5xl tablet:rounded-tl-4xl right-0'
		>
			<span className='text-white font-main text-sm leading-3 px-3 pt-1 tablet:text-3xl'>{title}</span>
		</div>
	);
};

export default CardTitle;
