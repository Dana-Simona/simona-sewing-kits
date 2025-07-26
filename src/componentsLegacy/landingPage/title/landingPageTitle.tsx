const TITLE = 'SIMONA';
const SUB_TITLE = 'Sewing kits';

const LandingPageTitle: React.FC = () => {
	return (
		<div className='flex flex-col w-full'>
			<h1 className='font-main text-6xl tablet:text-[9vw] laptop:text-[11vh]'>{TITLE}</h1>
			<h2 className='font-secondary -mt-4 ml-1 text-3xl tablet:text-[3vw]'>{SUB_TITLE}</h2>
		</div>
	);
};

export default LandingPageTitle;
