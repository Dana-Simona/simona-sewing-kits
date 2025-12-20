import MainFooterActions from './mainFooterActions';

const PhoneFooter: React.FC = () => {
	return (
		<div
			className='flex fixed bottom-0 bg-background-main w-full h-16 
                justify-center items-center rounded-t-3xl shadow-[-1px_-3px_20px_4px_rgba(0,0,0,0.25)]
				laptop:hidden drop-shadow-glow-xl z-50'
		>
			<MainFooterActions />
		</div>
	);
};

export default PhoneFooter;
