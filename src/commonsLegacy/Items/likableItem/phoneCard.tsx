interface Props {
	imgSrc: string;
	className?: string;
	id: string;
}

const PhoneCard: React.FC<Props> = ({ imgSrc, className, id }) => {
	return (
		<svg
			width='156'
			height='204'
			viewBox='0 0 156 204'
			fill='none'
			xmlns='http://www.w3.org/2000/svg'
			className={className}
		>
			<path
				d='M14.8652 34.5C24.8064 34.5 32.8652 26.4411 32.8652 16.5V7C32.8652 3.13401 35.9992 0 39.8652 0H148.905C152.771 0 155.905 3.13401 155.905 7V196.963C155.905 200.829 152.771 203.963 148.905 203.963H6.99999C3.134 203.963 0 200.829 0 196.963V41.5C0 37.634 3.13401 34.5 7 34.5H14.8652Z'
				fill={`url(#pattern-i-${id})`}
			/>
			<defs>
				<pattern id={`pattern-i-${id}`} patternContentUnits='objectBoundingBox' width='1' height='1'>
					<use href={`#image-i-${id}`} transform='matrix(0.00511036 0 0 0.00390625 -0.154126 0)' />
				</pattern>
				<image id={`image-i-${id}`} width='256' height='256' href={imgSrc} />
			</defs>
		</svg>
	);
};

export default PhoneCard;
