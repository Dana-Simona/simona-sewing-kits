interface Props {
	description: string;
}

const ViewDescription: React.FC<Props> = ({ description }) => {
	return (
		<div className='text-text-color font-secondary text-center text-2xl'>
			{description}
		</div>
	);
};

export default ViewDescription;
