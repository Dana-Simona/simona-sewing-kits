import { cn } from '@/lib/utils';
import Link from 'next/link';

interface Props {
	svg: React.ReactElement;
	label: string;
	labelClass: string;
	svgSecondLabel?: { svg: React.ReactElement; href: string };
	href: string;
}

const ActionPC: React.FC<Props> = ({ label, svg, labelClass, href, svgSecondLabel }) => {
	return (
		<div>
			<Link href={href} className='relative'>
				{svg}
				<span
					className={cn(
						'absolute rounded-full w-44 p-3 font-secondary text-xl flex items-center justify-center text-center whitespace-pre buttonHover',
						labelClass
					)}
				>
					{label}
				</span>
			</Link>
			{!!svgSecondLabel && <Link href={svgSecondLabel.href}>{svgSecondLabel.svg}</Link>}
		</div>
	);
};

export default ActionPC;
