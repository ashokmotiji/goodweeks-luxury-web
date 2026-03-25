// ─── Date & Currency Formatters ───────────────────────────────────────────────

export const fmtDate = (d: string) => {
    if (!d) return "—";
    let date: Date;
    if (d.includes("/")) {
        const [dp] = d.split(" ");
        const [day, month, year] = dp.split("/");
        date = new Date(`${year}-${month}-${day}`);
    } else {
        date = new Date(d);
    }
    return date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
};

export const fmtDateShort = (d: string) => {
    if (!d) return "—";
    let date: Date;
    if (d.includes("/")) {
        const [dp] = d.split(" ");
        const [day, month, year] = dp.split("/");
        date = new Date(`${year}-${month}-${day}`);
    } else {
        date = new Date(d);
    }
    return date.toLocaleDateString("en-IN", { day: "2-digit", month: "2-digit", year: "numeric" });
};

export const fmtCurrency = (amount: number, currency = "INR") =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency, maximumFractionDigits: 2 }).format(amount);

// ─── Policy Helpers ───────────────────────────────────────────────────────────

export const extractTimes = (conditions: string[] = []) => {
    let checkIn = "3:00 PM";
    let checkOut = "11:00 AM";
    let minAge = "21";
    for (const c of conditions) {
        const ci = c.match(/CheckIn Time-Begin:\s*([^\s,<]+\s*[AP]M)/i);
        if (ci) checkIn = ci[1].trim();
        const co = c.match(/CheckOut Time:\s*([^\s,<]+\s*[AP]M)/i);
        if (co) checkOut = co[1].trim();
        const age = c.match(/Minimum CheckIn Age\s*:\s*(\d+)/i);
        if (age) minAge = age[1];
    }
    return { checkIn, checkOut, minAge };
};

export const parseDate = (dateStr: string) => {
    if (!dateStr) return null;
    if (dateStr.includes("/")) {
        const [datePart] = dateStr.split(" ");
        const [day, month, year] = datePart.split("/");
        return new Date(`${year}-${month}-${day}`);
    }
    return new Date(dateStr);
};

// ─── Amenity Icon Mapper ──────────────────────────────────────────────────────

import {
    Wifi, UtensilsCrossed, Dumbbell, Waves, ParkingCircle,
    HeadphonesIcon, Coffee, Tv, Wind, Car, ShowerHead, Sparkles,
} from "lucide-react";

export const amenityIcon = (name: string) => {
    const n = name.toLowerCase();
    if (n.includes("wifi") || n.includes("internet")) return Wifi;
    if (n.includes("restaurant") || n.includes("dining")) return UtensilsCrossed;
    if (n.includes("fitness") || n.includes("gym")) return Dumbbell;
    if (n.includes("pool") || n.includes("swim")) return Waves;
    if (n.includes("parking") || n.includes("valet")) return ParkingCircle;
    if (n.includes("concierge") || n.includes("service")) return HeadphonesIcon;
    if (n.includes("coffee") || n.includes("tea")) return Coffee;
    if (n.includes("tv") || n.includes("television")) return Tv;
    if (n.includes("air condition") || n.includes("climate")) return Wind;
    if (n.includes("car")) return Car;
    if (n.includes("shower") || n.includes("bathroom")) return ShowerHead;
    return Sparkles;
};

// ─── Night Calculator ─────────────────────────────────────────────────────────

export const calcNights = (checkIn?: string, checkOut?: string): number => {
    if (!checkIn || !checkOut) return 1;
    return Math.max(
        1,
        Math.round((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / 86400000),
    );
};