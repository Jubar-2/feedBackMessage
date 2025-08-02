import Navbar from '@/components/Navbar';
import NextAuthSessionProvider from '@/components/NextAuthSessionProvider';

interface RootLayoutProps {
    children: React.ReactNode;
}

export default async function RootLayout({ children }: RootLayoutProps) {
    return (
        <div className="flex flex-col min-h-screen">
            <NextAuthSessionProvider>
                <Navbar />
                {children}
            </NextAuthSessionProvider>
        </div>
    );
}