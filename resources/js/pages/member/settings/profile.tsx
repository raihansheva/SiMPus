import { Form, Head, Link, usePage } from "@inertiajs/react";
import ProfileController from "@/actions/App/Http/Controllers/Settings/ProfileController";
import InputError from "@/components/input-error";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { send } from "@/routes/verification";
import { Mail, ShieldCheck, UserRound } from "lucide-react";
import type { Auth } from "@/types";

type PageProps = {
    auth: Auth;
};

export default function Profile({
    mustVerifyEmail,
    status,
}: {
    mustVerifyEmail: boolean;
    status?: string;
}) {
    const { auth } = usePage<PageProps>().props;

    const user = auth.user as typeof auth.user & {
        role?: string | null;
        profile_photo_url?: string | null;
    };

    const roleLabel = user.role
        ? user.role.charAt(0).toUpperCase() + user.role.slice(1)
        : "Member";

    const initials = user.name
        .split(" ")
        .slice(0, 2)
        .map((word) => word.charAt(0))
        .join("")
        .toUpperCase();

    return (
        <>
            <Head title="Profil Saya" />

            <div className="space-y-6">
                {/* Page Heading */}
                <div>
                    <h2 className="text-xl font-semibold tracking-tight text-foreground">
                        Profil Saya
                    </h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Kelola informasi pribadi dan identitas akun SiMPus Anda.
                    </p>
                </div>

                {/* Profile Form */}
                <div className="rounded-xl border border-border bg-card p-5">
                    {/* Card Header */}
                    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                                <UserRound className="h-5 w-5 text-primary" />
                            </div>

                            <div>
                                <h3 className="font-semibold text-card-foreground">
                                    Informasi Pribadi
                                </h3>
                                <p className="text-sm text-muted-foreground">
                                    Perbarui nama dan alamat email akun Anda.
                                </p>
                            </div>
                        </div>

                        {/* Role Badge */}
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-lime-200 px-3 py-1 text-xs font-semibold text-lime-900 ring-1 ring-inset ring-lime-300">
                            <ShieldCheck className="h-3.5 w-3.5" />
                            {roleLabel}
                        </span>
                    </div>

                    <Form
                        {...ProfileController.update.form()}
                        options={{
                            preserveScroll: true,
                        }}
                        className="space-y-5"
                    >
                        {({ processing, errors }) => (
                            <>
                                <div className="grid gap-2">
                                    <Label htmlFor="name">Nama Lengkap</Label>

                                    <Input
                                        id="name"
                                        name="name"
                                        defaultValue={user.name}
                                        required
                                        autoComplete="name"
                                        placeholder="Masukkan nama lengkap"
                                        className="h-11"
                                    />

                                    <InputError message={errors.name} />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="email">Alamat Email</Label>

                                    <Input
                                        id="email"
                                        name="email"
                                        type="email"
                                        defaultValue={user.email}
                                        required
                                        autoComplete="username"
                                        placeholder="Masukkan alamat email"
                                        className="h-11"
                                    />

                                    <InputError message={errors.email} />
                                </div>

                                {/* Email Verification */}
                                {mustVerifyEmail &&
                                    user.email_verified_at === null && (
                                        <div className="rounded-lg border border-border bg-secondary/50 p-4">
                                            <div className="flex gap-3">
                                                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-primary" />

                                                <div className="space-y-2">
                                                    <p className="text-sm font-medium text-foreground">
                                                        Email belum diverifikasi
                                                    </p>

                                                    <p className="text-sm text-muted-foreground">
                                                        Silakan verifikasi
                                                        alamat email Anda untuk
                                                        memastikan keamanan
                                                        akun.
                                                    </p>

                                                    <Link
                                                        href={send()}
                                                        as="button"
                                                        className="text-sm font-semibold text-primary underline underline-offset-4 transition-colors hover:text-accent"
                                                    >
                                                        Kirim ulang email
                                                        verifikasi
                                                    </Link>

                                                    {status ===
                                                        "verification-link-sent" && (
                                                        <p className="text-sm font-medium text-primary">
                                                            Link verifikasi baru
                                                            telah dikirim.
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                {/* Save Button */}
                                <div className="flex justify-end">
                                    <Button
                                        type="submit"
                                        disabled={processing}
                                        className="min-w-36 bg-primary text-primary-foreground hover:bg-primary/90"
                                    >
                                        {processing
                                            ? "Menyimpan..."
                                            : "Simpan Perubahan"}
                                    </Button>
                                </div>
                            </>
                        )}
                    </Form>
                </div>
            </div>
        </>
    );
}
