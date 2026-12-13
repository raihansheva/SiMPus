
import MemberNavbar from '@/components/member/member-navbar';

interface MemberLayoutProps {
    children: React.ReactNode;
}

export default function MemberLayout({ children }: MemberLayoutProps) {
    return (
        <div className="min-h-screen bg-gray-50">
            <MemberNavbar />

            <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                {children}
            </main>
        </div>
    );
}
