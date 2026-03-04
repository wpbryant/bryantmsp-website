import { MarqueeLogos } from "@/components/MarqueeLogos";

const logos = [
  { name: "CDK Global", url: "/logos/cdk-global.png" },
  { name: "Reynolds & Reynolds", url: "/logos/reynolds-and-reynolds.png" },
  { name: "Dealertrack", url: "/logos/dealertrack.png" },
  { name: "Cox Automotive", url: "/logos/cox-automotive-logo.png" },
  { name: "Autosoft DMS", url: "/logos/autosoft-dms.png" },
  { name: "Tekion", url: "/logos/tekion-logo.png" },
  { name: "AVRS", url: "/logos/avrs.png" },
  { name: "VIN Solutions", url: "/logos/vinsolutions.png" },
  { name: "Fortellis", url: "/logos/fortellis-automotive-commerce-exchange.png" },
  { name: "NADA", url: "/logos/nada.png" },
];

export function LogoMarquee() {
  return (
    <section className="py-12 border-y bg-muted/30">
      <div className="container mx-auto px-4 mb-8">
        <p className="text-center text-sm text-muted-foreground uppercase tracking-wider">
          Trusted expertise with industry-leading platforms
        </p>
      </div>
      <MarqueeLogos logos={logos} className="h-20" />
    </section>
  );
}
