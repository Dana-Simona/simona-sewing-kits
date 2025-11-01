interface Props {
	title: string;
}

const viewTitle: React.FC<Props> = ({ title }) => {
	return (
		<h2
			className='w-full flex justify-center items-center text-center text-5xl mt-10
					font-main text-text-color drop-shadow-glow/30 pt-2'
		>
			{title}
		</h2>
	);
};

export default viewTitle;
