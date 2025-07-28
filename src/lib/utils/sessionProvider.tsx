'use client';

import { SessionProvider } from 'next-auth/react';
import { ReactNode } from 'react';
import ValidationWrapper from './validation';

const SessionProviderWrapper = ({ children }: { children: ReactNode }) => {
	return (
		<SessionProvider>
			<ValidationWrapper>{children}</ValidationWrapper>
		</SessionProvider>
	);
};

export default SessionProviderWrapper;
