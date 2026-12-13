
import { Head } from '@inertiajs/react';

export default function DashboardMahasiswa() {
    return (
        <>
            <Head title="Dashboard Mahasiswa" />

            <section className="space-y-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        Dashboard Mahasiswa
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        Selamat datang di Sistem Informasi Perpustakaan SiMPus.
                    </p>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                    <h2 className="text-lg font-semibold text-gray-800">
                        Selamat Datang!
                    </h2>

                    <p className="mt-2 text-sm text-gray-600">
                        Temukan koleksi buku dan kelola aktivitas peminjaman
                        perpustakaan melalui halaman ini.
                    </p>
                </div>
            </section>
        </>
    );
}
