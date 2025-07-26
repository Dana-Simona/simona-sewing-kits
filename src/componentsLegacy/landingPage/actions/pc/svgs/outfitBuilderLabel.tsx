interface Props {
	className?: string;
	label: string;
}

const OutfitBuilderLabel: React.FC<Props> = ({ className, label }) => {
	const labelLines = label.split('\n');

	return (
		<svg
			width='237'
			height='96'
			viewBox='0 0 237 96'
			fill='none'
			xmlns='http://www.w3.org/2000/svg'
			className={className}
		>
			<g className='buttonHover'>
				<path
					d='M0 24C0 10.7452 10.7452 0 24 0H118.088C130.742 0 141 10.2581 141 22.9121C141 35.5661 151.258 45.8241 163.912 45.8241H173C186.255 45.8241 197 56.5693 197 69.8241V71.5C197 84.7548 186.255 95.5 173 95.5H94C82.1259 95.5 72.5 85.8741 72.5 74C72.5 62.1259 62.8741 52.5 51 52.5H24C10.7452 52.5 0 41.7548 0 28.5V24Z'
					fill='#FFC3B0'
				/>
				<text x='20' y='35' fill='black' className='font-secondary text-2xl whitespace-pre'>
					{labelLines.map((line, index) => (
						<tspan key={index} x='0' dy={index === 0 ? '0em' : '1.7em'}>
							{line}
						</tspan>
					))}
				</text>
			</g>
		</svg>
	);
};

export default OutfitBuilderLabel;
