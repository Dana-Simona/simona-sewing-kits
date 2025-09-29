import SessionProviderWrapper from '@/lib/utils/sessionProvider';
import './globals.css';
import QueryProvider from './_providers/QueryProviders';

export const metadata = {
	title: 'Simona Sewing Kits',
	description: 'Simona Sewing Kits',
};

const RootLayout = ({ children }: { children: React.ReactNode }) => {
	return (
		<html lang='en'>
			<body className='bg-background-main'>
				<QueryProvider>
					<SessionProviderWrapper>{children}</SessionProviderWrapper>
				</QueryProvider>
			</body>
		</html>
	);
};

export default RootLayout;
