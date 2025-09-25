const MAIN_TITLE = 'SIMONA';
const SECONDARY_TITLE = 'Sewing kits';

const Title: React.FC = () => {
	return (
		<div className='flex flex-col text-5xl p-10 bg-gray-200'>
			<span className='font-main'>{MAIN_TITLE}</span>
            <span className='font-secondary text-2xl'>{SECONDARY_TITLE}</span>
		</div>
	);
};

export default Title;
