'use client';
import { useSession } from 'next-auth/react';
import { CircleUserRoundIcon } from 'lucide-react';

const Header: React.FC = () => {
	const { data: session } = useSession();
	const userName = session?.user?.name ?? 'guest';
	return (
		<div className='flex flex-col items-center'>
			<CircleUserRoundIcon />
			{userName}
		</div>
	);
};

export default Header;
