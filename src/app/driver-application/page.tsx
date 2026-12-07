import type { Metadata } from "next";
import { Container } from "@/components/container";
import { DriverApplicationForm } from "@/components/driver-application-form";

export const metadata: Metadata = {
  title: "Driver Application",
  robots: { index: false, follow: false },
};

export default function DriverApplicationPage() {
  return (
    <section className="bg-cream py-14 md:py-20">
      <Container>
        <h1 className="max-w-4xl text-[clamp(2.2rem,5vw,3.75rem)] font-extrabold leading-[0.95] tracking-[-0.045em]">
          Roadrunner USA Inc — Driver Application
        </h1>
        <p className="mt-3 text-sm font-medium tracking-[0.08em] text-muted-foreground">
          USDOT 4053018
        </p>
        <div className="mt-8">
          <DriverApplicationForm />
        </div>
      </Container>
    </section>
  );
}
