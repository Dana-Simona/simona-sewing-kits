import PCAction from './pcAction';

const EXPLORE = 'Explore more';
const PATTERNS = 'Free sewing patterns';
const OUTFIT_BUILDER = 'Outfit builder';

const PCActions: React.FC = () => {
	return (
		<div className='hidden bg-gray-200 laptop:flex gap-5 m-10'>
			<div className='flex flex-col gap-5'>
				<PCAction title={EXPLORE} href='/browse' />
				<PCAction title={PATTERNS} href='/sewing-patterns' />
			</div>
			<div className='flex justify-center items-center'>
				<PCAction title={OUTFIT_BUILDER} href='/outfit-builder' />
			</div>
		</div>
	);
};

export default PCActions;
