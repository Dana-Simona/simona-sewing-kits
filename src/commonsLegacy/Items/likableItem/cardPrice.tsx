interface Props {
	price: number;
}

const CardPrice: React.FC<Props> = ({ price }) => {
	return <span className='text-xl tablet:text-3xl tablet:absolute right-0 tablet:right-5'>${price}</span>;
};

export default CardPrice;
