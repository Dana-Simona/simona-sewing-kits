interface Props {
	label: string;
	onClick: () => void;
}

const SignUpButton: React.FC<Props> = ({ label, onClick }) => {
	return (
		<button
			className='w-40 rounded-full p-2 text-2xl font-secondary buttonHover'
			onClick={onClick}
		>
			{label}
		</button>
	);
};

export default SignUpButton;
