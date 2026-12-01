import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { WarehouseForm } from "@/components/warehouse-form";
import { warehouseHiringOpen } from "@/lib/hiring";

export const metadata: Metadata = {
  title: "Warehouse Associate",
  description:
    "Apply for warehouse and cross-dock work with RoadRunner USA. Load and unload trailers, organize freight, and move pallets.",
  robots: { index: false, follow: false },
};

export default function WarehouseApplyPage() {
  return (
    <Suspense
      fallback={
        <PageHero eyebrow="Careers" title="Warehouse Associate" lede="RoadRunner USA" />
      }
    >
      <WarehouseApply />
    </Suspense>
  );
}

async function WarehouseApply() {
  await connection();
  if (!warehouseHiringOpen()) {
    return (
      <PageHero
        eyebrow="Careers"
        title="Warehouse Associate"
        lede="This position has been filled."
      />
    );
  }

  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Warehouse Associate"
        lede="Load and unload trailers, organize freight, and move pallets with a pallet jack or forklift."
      />
      <section className="bg-cream py-14 md:py-20">
        <Container className="grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="max-w-xl space-y-4 text-base leading-7 text-ink/75">
            <p>
              This is cross-dock work. Freight comes off one trailer and goes out on another.
              You load and unload trailers, keep freight organized, and move pallets with a pallet
              jack or forklift.
            </p>
            <p>Send your name, a way to reach you, and a copy of your driver&apos;s license or state ID.</p>
          </div>
          <WarehouseForm />
        </Container>
      </section>
    </>
  );
}
