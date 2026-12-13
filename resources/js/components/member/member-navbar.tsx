
import { Link, router, usePage } from '@inertiajs/react';
import { useState } from 'react';

import {
    LayoutGrid,
    BookOpen,
    ArrowLeftRight,
    History,
    Menu,
    UserRound,
    Settings,
    LogOut,
} from 'lucide-react';

import AppLogo from '@/components/app-logo';

import {
    Avatar,
    AvatarFallback,
    AvatarImage,
} from '@/components/ui/avatar';

import { Button } from '@/components/ui/button';

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

type MemberRole = 'mahasiswa' | 'dosen';

interface SharedProps {
    auth: {
        user: {
            id?: number;
            name: string;
            email: string;
            role: MemberRole | null;
            profile_photo_url?: string | null;
        } | null;
    };
}

interface ProfileDropdownProps {
    user: NonNullable<SharedProps['auth']['user']>;
    role: MemberRole;
}

const menuByRole: Record<
    MemberRole,
    {
        title: string;
        href: string;
        icon: typeof LayoutGrid;
    }[]
> = {
    mahasiswa: [
        {
            title: 'Dashboard',
            href: '/mahasiswa/dashboard',
            icon: LayoutGrid,
        },
        {
            title: 'Katalog Koleksi',
            href: '/mahasiswa/koleksi',
            icon: BookOpen,
        },
        {
            title: 'Peminjaman Saya',
            href: '/mahasiswa/peminjaman',
            icon: ArrowLeftRight,
        },
        {
            title: 'Riwayat',
            href: '/mahasiswa/riwayat',
            icon: History,
        },
    ],

    dosen: [
        {
            title: 'Dashboard',
            href: '/dosen/dashboard',
            icon: LayoutGrid,
        },
        {
            title: 'Katalog Koleksi',
            href: '/dosen/koleksi',
            icon: BookOpen,
        },
        {
            title: 'Peminjaman Saya',
            href: '/dosen/peminjaman',
            icon: ArrowLeftRight,
        },
        {
            title: 'Riwayat',
            href: '/dosen/riwayat',
            icon: History,
        },
    ],
};

function getInitials(name: string): string {
    return name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((word) => word.charAt(0).toUpperCase())
        .join('');
}

// Profile Dropdown
function ProfileDropdown({ user, role }: ProfileDropdownProps) {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    variant="ghost"
                    size="icon"
                    className="h-10 w-10 rounded-full p-0 hover:bg-gray-100"
                    aria-label="Menu profil"
                >
                    <Avatar className="h-10 w-10 border border-[#F4E9EC]">
                        <AvatarImage
                            src={user.profile_photo_url ?? undefined}
                            alt={user.name}
                        />

                        <AvatarFallback className="bg-[#F4E9EC] font-semibold text-[#4A1728]">
                            {getInitials(user.name)}
                        </AvatarFallback>
                    </Avatar>
                </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent
                align="end"
                sideOffset={8}
                className="w-64"
            >
                {/* User Information */}
                <DropdownMenuLabel className="font-normal">
                    <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                            <AvatarImage
                                src={user.profile_photo_url ?? undefined}
                                alt={user.name}
                            />

                            <AvatarFallback className="bg-[#F4E9EC] font-semibold text-[#4A1728]">
                                {getInitials(user.name)}
                            </AvatarFallback>
                        </Avatar>

                        <div className="flex min-w-0 flex-col">
                            <span className="truncate text-sm font-semibold text-gray-800">
                                {user.name}
                            </span>

                            <span className="truncate text-xs text-gray-500">
                                {user.email}
                            </span>

                            <span className="mt-1 text-xs capitalize text-[#4A1728]">
                                {role}
                            </span>
                        </div>
                    </div>
                </DropdownMenuLabel>

                <DropdownMenuSeparator />

                {/* Profile Menu */}
                <DropdownMenuGroup>
                    <DropdownMenuItem asChild>
                        <Link href="/member/mahasiswa/settings/profile">
                            <UserRound className="mr-2 h-4 w-4" />
                            Profil Saya
                        </Link>
                    </DropdownMenuItem>

                    <DropdownMenuItem asChild>
                        <Link href="/member/mahasiswa/settings/profile">
                            <Settings className="mr-2 h-4 w-4" />
                            Pengaturan Akun
                        </Link>
                    </DropdownMenuItem>
                </DropdownMenuGroup>

                <DropdownMenuSeparator />

                {/* Logout */}
                <DropdownMenuItem
                    onClick={() => router.post('/logout')}
                    className="cursor-pointer text-red-600 focus:bg-red-50 focus:text-red-600"
                >
                    <LogOut className="mr-2 h-4 w-4" />
                    Keluar
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}

export default function MemberNavbar() {
    const page = usePage();

    const { auth } = page.props as unknown as SharedProps;
    const url = page.url;

    const [mobileOpen, setMobileOpen] = useState(false);

    const user = auth.user;
    const role = user?.role;

    if (!user || !role || !(role in menuByRole)) {
        return null;
    }

    const menuItems = menuByRole[role];

    return (
        <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

                {/* Logo */}
                <Link
                    href={`/${role}/dashboard`}
                    className="flex items-center gap-2"
                >
                    <AppLogo />
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden items-center gap-1 md:flex">
                    {menuItems.map((item) => {
                        const Icon = item.icon;

                        const active =
                            url === item.href ||
                            url.startsWith(item.href + '/');

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                                    active
                                        ? 'bg-[#4A1728] text-white'
                                        : 'text-gray-600 hover:bg-gray-100 hover:text-[#4A1728]'
                                }`}
                            >
                                <Icon size={17} />
                                <span>{item.title}</span>
                            </Link>
                        );
                    })}
                </nav>

                {/* Desktop Profile */}
                <div className="hidden md:block">
                    <ProfileDropdown user={user} role={role} />
                </div>

                {/* Mobile Button */}
                <button
                    type="button"
                    onClick={() => setMobileOpen((prev) => !prev)}
                    className="rounded-lg p-2 text-gray-700 transition hover:bg-gray-100 md:hidden"
                    aria-label="Toggle navigation"
                    aria-expanded={mobileOpen}
                >
                    <Menu size={22} />
                </button>
            </div>

            {/* Mobile Navigation */}
            {mobileOpen && (
                <nav className="border-t border-gray-200 bg-white px-4 py-3 md:hidden">

                    {menuItems.map((item) => {
                        const Icon = item.icon;

                        const active =
                            url === item.href ||
                            url.startsWith(item.href + '/');

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setMobileOpen(false)}
                                className={`mb-1 flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors ${
                                    active
                                        ? 'bg-[#4A1728] text-white'
                                        : 'text-gray-600 hover:bg-gray-100 hover:text-[#4A1728]'
                                }`}
                            >
                                <Icon size={18} />
                                <span>{item.title}</span>
                            </Link>
                        );
                    })}

                    {/* Mobile Profile */}
                    <div className="mt-3 flex items-center justify-between border-t border-gray-200 pt-3">
                        <div className="flex min-w-0 items-center gap-2">
                            <Avatar className="h-9 w-9">
                                <AvatarImage
                                    src={user.profile_photo_url ?? undefined}
                                    alt={user.name}
                                />

                                <AvatarFallback className="bg-[#F4E9EC] font-semibold text-[#4A1728]">
                                    {getInitials(user.name)}
                                </AvatarFallback>
                            </Avatar>

                            <div className="min-w-0 leading-tight">
                                <p className="truncate text-sm font-semibold text-gray-800">
                                    {user.name}
                                </p>

                                <p className="text-xs capitalize text-gray-500">
                                    {role}
                                </p>
                            </div>
                        </div>

                        <ProfileDropdown user={user} role={role} />
                    </div>
                </nav>
            )}
        </header>
    );
}
