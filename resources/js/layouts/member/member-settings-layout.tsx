
import { Link, usePage } from "@inertiajs/react";
import {
    LockKeyhole,
    Monitor,
    UserRound,
    ShieldCheck,
    Info,
} from "lucide-react";

interface MemberSettingsLayoutProps {
    children: React.ReactNode;
}

export default function MemberSettingsLayout({
    children,
}: MemberSettingsLayoutProps) {
    const { url } = usePage();

    const basePath = url.startsWith("/member/dosen/")
        ? "/member/dosen/settings"
        : "/member/mahasiswa/settings";

    const menuItems = [
        {
            title: "Profil",
            description: "Kelola informasi profil akun",
            href: `${basePath}/profile`,
            icon: UserRound,
        },
        {
            title: "Kata Sandi",
            description: "Ubah kata sandi akun",
            href: `${basePath}/security`,
            icon: LockKeyhole,
        },
        {
            title: "Tampilan",
            description: "Atur tampilan aplikasi",
            href: `${basePath}/appearance`,
            icon: Monitor,
        },
    ];

    return (
        <div className="w-full">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-2xl font-bold tracking-tight text-foreground">
                    Pengaturan Akun
                </h1>
                <p className="mt-1 text-sm text-muted-foreground">
                    Kelola informasi akun dan preferensi aplikasi SiMPus.
                </p>
            </div>

            {/* Main Layout */}
            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[220px_minmax(0,1fr)] xl:grid-cols-[220px_minmax(0,1fr)_260px]">

                {/* Sidebar Navigation */}
                <aside className="min-w-0">
                    <nav className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
                        {menuItems.map((item) => {
                            const Icon = item.icon;
                            const isActive =
                                url.split("?")[0] === item.href;

                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-3 transition-colors lg:w-full ${
                                        isActive
                                            ? "bg-secondary text-secondary-foreground"
                                            : "text-muted-foreground hover:bg-muted hover:text-foreground"
                                    }`}
                                >
                                    <Icon className="h-4 w-4 shrink-0" />

                                    <div className="min-w-0">
                                        <p className="text-sm font-medium">
                                            {item.title}
                                        </p>
                                        <p className="hidden text-xs text-muted-foreground lg:block">
                                            {item.description}
                                        </p>
                                    </div>
                                </Link>
                            );
                        })}
                    </nav>
                </aside>

                {/* Main Content */}
                <section className="min-w-0 rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
                    {children}
                </section>

                {/* Information Sidebar */}
                <aside className="hidden space-y-4 xl:block">
                    <div className="rounded-2xl border border-border bg-card p-5">
                        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
                            <ShieldCheck className="h-5 w-5" />
                        </div>

                        <h3 className="text-sm font-semibold text-foreground">
                            Keamanan Akun
                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                            Jaga keamanan akun dengan menggunakan kata
                            sandi yang kuat dan tidak membagikan informasi
                            login kepada orang lain.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-border bg-muted/50 p-5">
                        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-background text-primary">
                            <Info className="h-5 w-5" />
                        </div>

                        <h3 className="text-sm font-semibold text-foreground">
                            Informasi SiMPus
                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                            Pastikan informasi akun selalu diperbarui
                            agar proses administrasi perpustakaan
                            berjalan dengan baik.
                        </p>
                    </div>
                </aside>
            </div>
        </div>
    );
}
