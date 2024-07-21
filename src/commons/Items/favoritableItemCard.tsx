interface Props {
	className?: string;
	imgSrc: string;
}

const FavoritableItemCard: React.FC<Props> = ({ className, imgSrc }) => {
	return (
		<svg
			width='412'
			height='539'
			viewBox='0 0 412 539'
			fill='none'
			xmlns='http://www.w3.org/2000/svg'
		>
			<path
				d='M25.5 52C39.5833 52 51 40.3357 51 26.2524V26.2524C51 11.893 62.6406 0 77 0H376C395.882 0 412 16.1177 412 36V503C412 522.882 395.882 539 376 539H36C16.1177 539 0 522.882 0 503V77.5C0 63.4167 11.4167 52 25.5 52V52Z'
				fill='url(#pattern0_472_89)'
			/>
			<defs>
				<pattern id='pattern0_472_89' patternContentUnits='objectBoundingBox' width='1' height='1'>
					<use href='#image0_472_89' transform='matrix(0.00296656 0 0 0.00226757 -1.10936 0)' />
				</pattern>
				<image id='image0_472_89' width='1085' height='441' href={imgSrc} />
			</defs>
		</svg>
	);
};

export default FavoritableItemCard;
