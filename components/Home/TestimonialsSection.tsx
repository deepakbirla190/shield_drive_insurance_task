"use client";

import {
  Card,
  CardContent,
} from "@/components/ui/card";

interface Testimonial {
  name: string;
  location: string;
  quote: string;
}

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
}

export default function TestimonialsSection({
  testimonials,
}: TestimonialsSectionProps) {
  return (
    <section className="border-t py-16">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-center text-3xl font-bold">
          What drivers are saying
        </h2>

        <p className="mt-3 text-center text-muted-foreground">
          Thousands of drivers trust us to find the right coverage.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item) => (
            <Card
              key={item.name}
              className="transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <CardContent className="space-y-5 p-6">
                <blockquote className="text-muted-foreground leading-7">
                  "{item.quote}"
                </blockquote>

                <div>
                  <h4 className="font-semibold">
                    {item.name}
                  </h4>

                  <p className="text-sm text-muted-foreground">
                    {item.location}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}