const MAIN_TITLE = 'SIMONA';
const SECONDARY_TITLE = 'Sewing kits';

const Title: React.FC = () => {
	return (
		<div className='flex flex-col text-5xl p-10 bg-gray-200'>
			<span>{MAIN_TITLE}</span>
            <span className='text-2xl'>{SECONDARY_TITLE}</span>
		</div>
	);
};

export default Title;
