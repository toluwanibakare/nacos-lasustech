import Layout from "@/components/Layout";
import {
  ShoppingBag,
  ShieldCheck,
  BadgeCheck,
  Megaphone,
  Store as StoreIcon,
  PackageCheck,
  HandCoins,
  ClipboardList,
} from "lucide-react";

const FEATURES = [
  {
    icon: ShoppingBag,
    title: "Products and Services",
    desc: "Sell what you build and offer what you do best, from laptops and accessories to design, development and tutoring services.",
  },
  {
    icon: ShieldCheck,
    title: "Escrow Payments",
    desc: "The buyer pays into escrow first. The seller gets paid once the buyer confirms delivery, so nobody has to trust a stranger with their money.",
  },
  {
    icon: BadgeCheck,
    title: "Registered Students Only",
    desc: "Every seller is a registered Computer Science student, verified through the department, so you always know who you are dealing with.",
  },
  {
    icon: Megaphone,
    title: "Adverts",
    desc: "Promote your business, event or service to the whole department with featured advert placements on the store.",
  },
];

const STEPS = [
  {
    icon: ClipboardList,
    title: "List it",
    desc: "Post your product or service with a price and clear details.",
  },
  {
    icon: HandCoins,
    title: "Buyer pays into escrow",
    desc: "Payment is held safely by the platform, not sent straight to the seller.",
  },
  {
    icon: PackageCheck,
    title: "Deliver and confirm",
    desc: "The buyer receives the product or service and confirms it is as described.",
  },
  {
    icon: ShieldCheck,
    title: "Money is released",
    desc: "Once confirmed, the payment is released to the seller. Simple and safe for both sides.",
  },
];

const Store = () => {
  return (
    <Layout>
      {/* Page Header Banner matching other pages */}
      <section className="bg-foreground py-14 md:py-20">
        <div className="container">
          <div className="max-w-lg">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">NACOS Store</span>
            <h1 className="mt-2 font-display text-3xl font-bold text-white md:text-4xl">
              Buy and sell within the department
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-white/60">
              A marketplace built for registered Computer Science students to buy and sell products
              and services, with escrow keeping every payment safe and convenient.
            </p>
            <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
              <StoreIcon className="h-3.5 w-3.5" />
              Coming Soon
            </span>
          </div>
        </div>
      </section>

      {/* Main Section */}
      <section className="bg-background py-14 md:py-20">
        <div className="container">
          <div className="max-w-2xl">
            <h2 className="font-display text-xl font-bold text-foreground">What is coming</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Students already buy from and sell to each other every day. The NACOS Store brings
              that trade onto one trusted platform, so payments move conveniently and both buyer
              and seller are protected.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-border bg-card p-5 shadow-sm transition-all hover:border-primary/30"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-sm font-bold text-foreground">{item.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 max-w-2xl">
            <h2 className="font-display text-xl font-bold text-foreground">How it will work</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Every order on the store goes through escrow. Here is the flow from listing to
              payout.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, i) => (
              <div key={step.title} className="rounded-xl border border-border bg-card p-5 shadow-sm">
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <step.icon className="h-5 w-5" />
                  </div>
                  <span className="font-display text-sm font-bold text-primary">
                    Step {i + 1}
                  </span>
                </div>
                <h3 className="font-display text-sm font-bold text-foreground">{step.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-2xl border border-border bg-muted/30 p-6">
            <h2 className="font-display text-base font-bold text-foreground">
              The store will live at store.nacoslasustech.org.ng
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              We are putting the finishing touches in place and will announce the launch date
              soon. If you sell products or offer services as a Computer Science student, get
              ready to open your shop.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Store;
