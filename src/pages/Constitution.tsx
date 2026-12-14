import { BookOpen, Clock } from "lucide-react";
import Layout from "@/components/Layout";

const Constitution = () => {
  return (
    <Layout>
      <section className="bg-foreground py-14 md:py-20">
        <div className="container">
          <div className="max-w-lg">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">Constitution</span>
            <h1 className="mt-2 font-display text-3xl font-bold text-white md:text-4xl">Amendment in Progress</h1>
            <p className="mt-3 text-sm leading-relaxed text-white/60">
              The NACOS LASUSTECH Chapter constitution is currently under amendment review.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="container max-w-3xl">
          <div className="rounded-lg border border-border bg-card p-6 text-center md:p-10">
            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-[#159931]/10">
              <BookOpen className="h-7 w-7 text-[#0F6C2B]" />
            </div>
            <h2 className="font-display text-xl font-bold text-foreground">Constitution Temporarily Unavailable</h2>
            <div className="mx-auto mt-4 max-w-xl space-y-4 text-sm leading-relaxed text-muted-foreground">
              <p>
                The constitution document is temporarily unavailable on this website while the amendment process is in progress. It cannot be read or downloaded here at this time.
              </p>
              <p>
                The updated version will be published on this page once the amendment process is complete and the new document is approved.
              </p>
              <p>
                For urgent governance questions in the meantime, please contact the NACOS executives or the secretariat.
              </p>
            </div>
            <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-[#159931]/30 bg-[#159931]/10 px-4 py-2 text-xs font-semibold text-[#0F6C2B]">
              <Clock className="h-3.5 w-3.5" /> Amendment in Progress
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Constitution;
