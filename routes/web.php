
<?php

use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Request;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return redirect()->route('login');
})->name('home');

#Pengarah dashboard setelah login

Route::middleware(['auth'])->group(function () {
    Route::get('/dashboard', function () {
        $role = Auth::user()?->role?->nama_role;

        return match ($role) {
            'petugas' => redirect()->route('admin.petugas.dashboard'),
            'mahasiswa' => redirect()->route('member.mahasiswa.dashboard'),
            'dosen' => redirect()->route('member.dosen.dashboard'),
            'pimpinan' => redirect()->route('admin.pimpinan.dashboard'),
            default => abort(403, 'Role akun tidak dikenali.'),
        };
    })->name('dashboard');
});



#Dashboard khusus petugas
Route::middleware(['auth', 'role:petugas'])->group(function () {
    Route::inertia('/petugas/dashboard', 'petugas/dashboard')
        ->name('petugas.dashboard');
});

#Dashboard khusus pimpinan
Route::middleware(['auth', 'role:pimpinan'])->group(function () {
    Route::inertia('/pimpinan/dashboard', 'pimpinan/dashboard')
        ->name('pimpinan.dashboard');
});

# Dashboard khusus mahasiswa
Route::middleware(['auth', 'role:mahasiswa'])->group(function () {
    Route::inertia('/member/mahasiswa/dashboard', 'member/mahasiswa/dashboard')
        ->name('member.mahasiswa.dashboard');
    # Pengaturan mahasiswa
    Route::inertia('/member/mahasiswa/settings/profile', 'member/settings/profile')
        ->name('member.mahasiswa.settings.profile');
    Route::inertia('/member/mahasiswa/settings/security', 'member/settings/security')
        ->name('member.mahasiswa.settings.security');
    Route::inertia('/member/mahasiswa/settings/appearance', 'member/settings/appearance')
        ->name('member.mahasiswa.settings.appearance');
});


# Dashboard khusus dosen
Route::middleware(['auth', 'role:dosen'])->group(function () {
    Route::inertia('/member/dosen/dashboard', 'member/dosen/dashboard')
        ->name('member.dosen.dashboard');
    # Pengaturan dosen
    Route::inertia('/member/dosen/settings/profile', 'member/settings/profile')
        ->name('member.dosen.settings.profile');
    Route::inertia('/member/dosen/settings/password', 'member/settings/password')
        ->name('member.dosen.settings.password');
    Route::inertia('/member/dosen/settings/appearance', 'member/settings/appearance')
        ->name('member.dosen.settings.appearance');
});

require __DIR__.'/settings.php';
