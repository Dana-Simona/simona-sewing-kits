import React from 'react';

interface Props {
	imgSrc: string;
	className?: string;
	id: string;
}

const PcCard: React.FC<Props> = ({ imgSrc, className, id }) => {
	return (
		<svg
			width='412'
			height='539'
			viewBox='0 0 412 539'
			fill='none'
			xmlns='http://www.w3.org/2000/svg'
			className={className}
		>
			<path
				fillRule='evenodd'
				clipRule='evenodd'
				d={`M376 0H87C73.7452 0 63 10.7452 63 24V39C63 52.2548 52.2548 63 39 63H24C10.7452 63 0 73.7452 0 87V503C0 522.882 16.1177 539 36 539H376C395.882 539 412 522.882 412 503V36C412 16.1177 395.882 0 376 0Z`}
				fill={`url(#pattern-${id})`}
			/>
			<defs>
				<pattern id={`pattern-${id}`} patternContentUnits='objectBoundingBox' width='1' height='1'>
					<use href={`#image-${id}`} transform='matrix(0.00511036 0 0 0.00390625 -0.154126 0)' />
				</pattern>
				<image id={`image-${id}`} width='256' height='256' href={imgSrc} />
			</defs>
		</svg>
	);
};

export default PcCard;
