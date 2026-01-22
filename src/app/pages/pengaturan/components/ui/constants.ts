
import {
    Settings2,
    Scale,
    Tag,
    Database,
    Settings2Icon,
    LayoutDashboard,
    Printer,
    UserCircle
} from 'lucide-react';

export const settingsMenu = [
    {
        id: "general",
        label: "Umum",
        icon: LayoutDashboard,
    },
    {
        id: "profile",
        label: "Profile Penimbang",
        icon: UserCircle,
    },
    {
        id: "printer",
        label: "Printer Struk",
        icon: Printer,
    },
    {
        id: "weight",
        label: "Timbangan",
        icon: Scale,
    },
    {
        id: "pricing",
        label: "Aturan Harga",
        icon: Tag,
    },
    {
        id: "data",
        label: "Data & Backup",
        icon: Database,
    },
    {
        id: "kalibrasi",
        label: "Kalibrasi",
        icon: Settings2Icon,
    },
];
