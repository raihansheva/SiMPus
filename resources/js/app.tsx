import { createInertiaApp } from "@inertiajs/react";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { initializeTheme } from "@/hooks/use-appearance";

import AppLayout from "@/layouts/app-layout";
import AuthLayout from "@/layouts/auth-layout";
import SettingsLayout from "@/layouts/settings/layout";
import MemberLayout from "@/layouts/member/member-layout";
import MemberSettingsLayout from "@/layouts/member/member-settings-layout";

const appName = import.meta.env.VITE_APP_NAME || "Laravel";

void createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),

    layout: (name) => {
        switch (true) {
            case name === "welcome":
                return null;

            case name.startsWith("auth/"):
                return AuthLayout;

            // Pengaturan khusus member
            case name.startsWith("member/settings/"):
                return [MemberLayout, MemberSettingsLayout];

            // Pengaturan admin
            case name.startsWith("settings/"):
                return [AppLayout, SettingsLayout];

            // Dashboard admin
            case name.startsWith("admin/petugas/"):
                return AppLayout;

            case name.startsWith("admin/pimpinan/"):
                return AppLayout;

            // Dashboard member
            case name.startsWith("member/mahasiswa/"):
                return MemberLayout;

            case name.startsWith("member/dosen/"):
                return MemberLayout;

            default:
                return AppLayout;
        }
    },

    strictMode: true,

    withApp(app) {
        return (
            <TooltipProvider delayDuration={0}>
                {app}
                <Toaster />
            </TooltipProvider>
        );
    },

    progress: {
        color: "#4B5563",
    },
});

// Initialize theme
initializeTheme();
