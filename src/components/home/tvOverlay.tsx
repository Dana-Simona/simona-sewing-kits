const TVOverlay: React.FC = () => {
	return (
		<div
			className='absolute top-0 z-20 h-screen w-full flex justify-center opacity-20  
                mix-blend-luminosity'
		>
			<img
				src='/landingPage/tvOverlay.jpg'
				className='h-full object-cover'
			/>
		</div>
	);
};

export default TVOverlay;
