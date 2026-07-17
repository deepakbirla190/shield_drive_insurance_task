"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import dynamic from "next/dynamic";
const QuoteForm = dynamic(() => import("../QuoteForm"), { ssr: false });

interface TrustSignal {
  label: string;
  detail: string;
}

interface HeroSectionProps {
  trustSignals: TrustSignal[];
}

export default function HeroSection({
  trustSignals,
}: HeroSectionProps) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-14">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.1fr_1fr]">
        {/* Left Content */}
        <div className="space-y-6">
          <Badge className="bg-guard/10 text-guard">
            Licensed in all 50 states
          </Badge>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Car insurance priced for the car you actually drive.
          </h1>

          <p className="max-w-lg text-muted-foreground text-lg leading-8">
            Tell us your vehicle&apos;s year, make, and model, and we&apos;ll
            match you with coverage built around it—not a generic estimate.
            Free quote, no obligation.
          </p>

          <Separator className='bg-amber-300' />

          <div className="grid gap-5 sm:grid-cols-3">
            {trustSignals.map((item) => (
              <div key={item.label}>
                <h4 className="font-semibold">
                  {item.label}
                </h4>

                <p className="text-sm text-muted-foreground">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Quote Form */}
        {/* <Card className="shadow-xl p-0 !border-none"> */}
          {/* <CardContent className='p-0 !border-none' > */}
            <QuoteForm />
          {/* </CardContent> */}
        {/* </Card> */}
      </div>
    </section>
  );
}