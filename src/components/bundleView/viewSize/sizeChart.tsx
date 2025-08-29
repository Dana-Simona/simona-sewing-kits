import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from '@/components/ui/table';

const headers = ['BUST', 'WAIST', 'LOWER HIPS', 'HEIGHT'];

const XS = ['XS', '75cm / 29.5"', '60cm / 24"', '80cm / 31.5"', '155cm / 61"'];
const S = ['S', '80cm / 31.5"', '65cm / 25.5"', '90cm / 36"', '160cm / 63"'];
const M = ['M', '86cm / 34"', '70cm / 27.5"', '97cm / 38.5"', '165cm / 65"'];
const L = ['L', '100cm / 39.5"', '81cm / 32"', '105cm / 41.5"', '170cm / 67"'];
const XL = [
	'XL',
	'110cm / 43.5"',
	'93cm / 37"',
	'115cm / 45.5"',
	'170cm / 67"',
];
const XXL = [
	'XXL',
	'120cm / 47"',
	'105cm / 41.5"',
	'125cm / 49.5"',
	'170cm / 67"',
];
const XXXL = [
	'XXXL',
	'128cm / 50.5"',
	'114cm / 45"',
	'135cm / 53.5"',
	'170cm / 67"',
];

const sizes = [XS, S, M, L, XL, XXL, XXXL];

const SizeChart: React.FC = () => {
	return (
		<Table>
			<TableHeader className='bg-gray-300'>
				<TableRow>
					<TableHead className=''>SIZE</TableHead>
					{headers.map((header) => (
						<TableHead key={header}>{header}</TableHead>
					))}
				</TableRow>
			</TableHeader>
			<TableBody>
				{sizes.map((size) => (
					<TableRow key={size[0]}>
						{size.map((measurement) => (
							<TableCell key={measurement}>
								{measurement}
							</TableCell>
						))}
					</TableRow>
				))}
			</TableBody>
		</Table>
	);
};

export default SizeChart;
