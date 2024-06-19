import SessionProviderWrapper from '@/lib/utils/sessionProvider';
import './globals.css';

export const metadata = {
    title: 'Simona Sewing Kits',
    description: 'Simona Sewing Kits',
}

const RootLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <html lang="en">
            <body className='bg-backgroundMain'>
                <SessionProviderWrapper>
                    {children}
                </SessionProviderWrapper>
            </body>
        </html>
    )
}

export default RootLayout;