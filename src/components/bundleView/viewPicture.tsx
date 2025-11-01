interface Props {
	shownImageSrc: string;
}
const ViewPicture: React.FC<Props> = ({ shownImageSrc }) => {
	return (
		<div className='w-full'>
			<img
				src={shownImageSrc}
				className='shadow-2xl card'
			/>
		</div>
	);
};

export default ViewPicture;
