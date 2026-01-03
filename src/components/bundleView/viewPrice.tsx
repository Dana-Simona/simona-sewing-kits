interface Props {
	price: number;
}

const ViewPrice: React.FC<Props> = ({ price }) => {
	return (
		<span className='text-text-color font-secondary text-3xl text-center mb-10'>
			${price.toFixed(2)}
		</span>
	);
};

export default ViewPrice;
