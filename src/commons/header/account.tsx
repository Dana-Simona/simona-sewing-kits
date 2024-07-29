'use client';
import { useSession } from 'next-auth/react';

const Header: React.FC = () => {
	const { data: session } = useSession();
	const userName = session?.user?.name ?? 'guest';
	return <div>{userName}</div>;
};

export default Header;
