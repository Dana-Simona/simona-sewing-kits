import './globals.css';

export const metadata = {
    title: 'Simona Sewing Kits',
    description: 'Simona Sewing Kits',
}

const RootLayout = ({ children, }: { children: React.ReactNode }) => {
    return (
        <html lang="en">
            <body className='bg-backgroundMain'>{children}</body>
        </html>
    )
}

export default RootLayout;