import type { Metadata } from "next";
import Link from "next/link";
import { photos, site } from "@/config/site";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { Photo } from "@/components/photo";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Company drivers earn $0.65/mile. Owner-operators keep 90% of revenue. Apply to drive a dry van for RoadRunner USA on the Southern California to Dallas round trip.",
};

const applyButtonClass = buttonVariants({ className: "h-12 px-6 text-base font-semibold" });

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Drive the Southern California–Dallas round trip."
        lede="Apply online in about 15 minutes: CDL, work history and consents all in one application."
      >
        <Link href="/driver-application" className={`${applyButtonClass} mt-8`}>
          Apply now
        </Link>
      </PageHero>
      <section className="border-b border-line bg-paper">
        <Container className="grid gap-10 py-12 md:grid-cols-2 md:py-16">
          <article id="company-drivers" className="scroll-mt-48">
            <p className="eyebrow text-muted-foreground">
              <span className="text-signal">/</span> Company drivers
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight">
              Company drivers earn $0.65/mile.
            </h2>
            <p className="mt-3 text-base leading-7 text-ink/75">
              Company driving on the Southern California–Dallas round trip pays $0.65 a mile.
              Steady miles year-round, with 24/7 dispatch support.
            </p>
          </article>
          <article id="owner-operators" className="scroll-mt-48">
            <p className="eyebrow text-muted-foreground">
              <span className="text-signal">/</span> Owner-operators
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight">
              Owner-operators keep 90% of revenue.
            </h2>
            <p className="mt-3 text-base leading-7 text-ink/75">
              Owner-operators on this lane keep 90% of revenue. Steady miles year-round,
              with 24/7 dispatch support. Home time and equipment are a conversation with the
              office.
            </p>
          </article>
          <div className="md:col-span-2">
            <Link href="/driver-application" className={applyButtonClass}>
              Apply now
            </Link>
          </div>
        </Container>
      </section>
      <section className="bg-cream py-14 md:py-20">
        <Container className="grid items-start gap-10 lg:grid-cols-2">
          <div className="overflow-hidden rounded-[1.4rem]">
            <div className="aspect-[4/3]">
              <Photo src={photos.dusk.src} alt={photos.dusk.alt} className="object-[center_18%]" />
            </div>
          </div>
          <div className="space-y-4 text-base leading-7 text-ink/75">
            <p>
              {site.legalName} runs company-operated dry vans. Company drivers earn $0.65/mile.
              Owner-operators keep 90% of revenue. Home time and equipment are a conversation
              with the office.
            </p>
            <p>
              Questions before you apply: {site.phone} or {site.email}.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
