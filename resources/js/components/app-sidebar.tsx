
import { Link, usePage } from '@inertiajs/react';
import {
    BookOpen,
    FolderGit2,
    LayoutGrid,
    Users,
    ArrowLeftRight,
    ClipboardList,
    History,
    FileText,
    ChartColumn,
} from 'lucide-react';

import AppLogo from '@/components/app-logo';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';

import type { NavItem } from '@/types';

type UserRole = 'petugas' | 'mahasiswa' | 'dosen' | 'pimpinan';

interface SharedProps {
    auth: {
        user: {
            id: number;
            name: string;
            email: string;
            role: UserRole | null;
        } | null;
    };
}

// Menu berdasarkan role
const menuByRole: Record<UserRole, NavItem[]> = {
    petugas: [
        {
            title: 'Dashboard',
            href: '/petugas/dashboard',
            icon: LayoutGrid,
        },
        {
            title: 'Data Anggota',
            href: '/petugas/anggota',
            icon: Users,
        },
        {
            title: 'Data Koleksi',
            href: '/petugas/koleksi',
            icon: BookOpen,
        },
        {
            title: 'Peminjaman',
            href: '/petugas/peminjaman',
            icon: ArrowLeftRight,
        },
        {
            title: 'Waiting List',
            href: '/petugas/waiting-list',
            icon: ClipboardList,
        },
        {
            title: 'Riwayat Transaksi',
            href: '/petugas/riwayat',
            icon: History,
        },
    ],

    pimpinan: [
        {
            title: 'Dashboard',
            href: '/pimpinan/dashboard',
            icon: LayoutGrid,
        },
        {
            title: 'Laporan',
            href: '/pimpinan/laporan',
            icon: FileText,
        },
        {
            title: 'Statistik Perpustakaan',
            href: '/pimpinan/statistik',
            icon: ChartColumn,
        },
        {
            title: 'Riwayat Transaksi',
            href: '/pimpinan/riwayat',
            icon: History,
        },
    ],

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
            title: 'Waiting List',
            href: '/mahasiswa/waiting-list',
            icon: ClipboardList,
        },
        {
            title: 'Riwayat Peminjaman',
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
            title: 'Riwayat Peminjaman',
            href: '/dosen/riwayat',
            icon: History,
        },
    ],
};


export function AppSidebar() {
    const { auth } = usePage().props as unknown as SharedProps;

    const role = auth.user?.role;

    const mainNavItems = role ? menuByRole[role] ?? [] : [];

    const dashboardHref = mainNavItems[0]?.href ?? '/dashboard';

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboardHref} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                {/* <NavFooter
                    items={}
                    className="mt-auto"
                /> */}
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
