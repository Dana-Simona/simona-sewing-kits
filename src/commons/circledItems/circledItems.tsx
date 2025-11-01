import { cn } from '@/lib/utils';
import * as React from 'react';

interface Props {
	items: any[];
	element: (item: any) => React.ReactElement;
	radius: number | string;
	startDegree?: number;
	endDegree?: number;
	containerClassName?: string;
	itemClassName?: string;
}

const CircledItems: React.FC<Props> = ({
	items,
	element,
	radius,
	startDegree = 0,
	endDegree = 360,
	containerClassName,
	itemClassName,
}) => {
	const n = items.length;
	const radiusValue = typeof radius === 'number' ? `${radius}px` : radius;

	let sweepAngle = endDegree - startDegree;

	if (sweepAngle < 0) {
		sweepAngle += 360;
	}

	if (sweepAngle === 360) {
		sweepAngle = 360 - 360 / n;
	}

	const angleIncrement = n > 1 ? sweepAngle / (n - 1) : 0;

	const singleItemAngle = n === 1 ? startDegree : 0;

	return (
		<div className={cn('relative mx-auto w-full aspect-square', containerClassName)}>
			{items.map((item, index) => {
				const positionAngle =
					n === 1
						? singleItemAngle
						: startDegree + index * angleIncrement;

				const style = {
					transform: `rotate(${positionAngle}deg)
                        translate(${radiusValue})
                        rotate(${-(positionAngle + 90)}deg)`,
				};

				return (
					<div
						key={index}
						className={cn(
							'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
							itemClassName
						)}
						style={style}
					>
						{element(item)}
					</div>
				);
			})}
		</div>
	);
};

export default CircledItems;
