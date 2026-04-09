import { Separator } from "@/components/ui/separator";
import { Clock, MapPin, Phone } from "lucide-react";

const INFO_ITEMS = [
  {
    icon: MapPin,
    label: "Location",
    value: "Sembakkam, Chennai",
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon – Sun: 10:00 AM – 8:00 PM",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 XXXXX XXXXX",
  },
];

export function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined"
      ? encodeURIComponent(window.location.hostname)
      : "";

  return (
    <footer className="bg-card border-t border-border" data-ocid="site-footer">
      <div className="container mx-auto px-4 py-10">
        {/* Brand */}
        <div className="text-center mb-8">
          <h2 className="font-display text-2xl font-semibold text-foreground mb-1">
            VV Mart
          </h2>
          <p className="font-body text-sm text-muted-foreground">
            Your trusted neighbourhood general store
          </p>
        </div>

        <Separator className="mb-8" />

        {/* Info grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          {INFO_ITEMS.map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="flex flex-col items-center gap-2 text-center"
            >
              <div className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center">
                <Icon size={16} className="text-primary" strokeWidth={1.8} />
              </div>
              <p className="font-body text-xs uppercase tracking-widest text-muted-foreground">
                {label}
              </p>
              <p className="font-body text-sm text-foreground">{value}</p>
            </div>
          ))}
        </div>

        <Separator className="mb-6" />

        {/* Copyright */}
        <div className="text-center space-y-1">
          <p className="font-body text-xs text-muted-foreground">
            This website is created by Viswajit
          </p>
          <p className="font-body text-xs text-muted-foreground">
            © {year} VV Mart, Sembakkam.{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-smooth underline underline-offset-2"
            >
              Built with love using caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
