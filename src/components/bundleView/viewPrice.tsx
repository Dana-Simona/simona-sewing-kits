interface Props {
	price: number;
}

const ViewPrice: React.FC<Props> = ({ price }) => {
	return (
		<span className='text-text-color font-secondary text-3xl text-center'>
			${price}
		</span>
	);
};

export default ViewPrice;
