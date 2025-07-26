const LandingPageBackground: React.FC = () => {
	return (
		<div className='fixed bg-gradient-to-b from-[#ffe1d0] w-[100vw] h-[100vh]  -z-1'>
			<img
				src='/placeholders/landingPageCharacter.png'
				className='h-full tablet:right-20 right-0 absolute object-cover opacity-30 laptop:opacity-100'
			/>
		</div>
	);
};

export default LandingPageBackground;
