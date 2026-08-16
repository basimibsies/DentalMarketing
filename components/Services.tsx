import { Eyebrow } from "@/components/Eyebrow";
import { Vignette } from "@/components/vignettes";
import { services } from "@/lib/site";

export function Services() {
  return (
    <section id="agents" className="wrap scroll-mt-6 py-[clamp(56px,8vw,96px)]">
      <div className="mb-[clamp(36px,5vw,56px)] max-w-[56ch]">
        <Eyebrow>Meet the agents</Eyebrow>
        <h2 className="mt-3.5 text-[clamp(1.8rem,3.6vw,2.5rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-ink">
          Six agents on staff. No added payroll.
        </h2>
        <p className="mt-4 max-w-[52ch] text-[1rem] text-ink-soft">
          Each one runs a job a person used to be paid for — around the clock,
          without sick days, reporting to you.
        </p>
      </div>

      <div className="flex flex-col gap-[clamp(40px,6vw,72px)]">
        {services.map((service, i) => (
          <article
            key={service.title}
            className="grid items-center gap-[clamp(24px,4vw,56px)] min-[900px]:grid-cols-2"
          >
            <div className={i % 2 === 1 ? "min-[900px]:order-last" : ""}>
              <Eyebrow>{service.eyebrow}</Eyebrow>
              <h3 className="mt-3 mb-3 text-[clamp(1.4rem,2.4vw,1.85rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-ink">
                {service.title}
              </h3>
              <p className="max-w-[46ch] text-[1rem] text-ink-soft">{service.body}</p>
              <p className="mt-4 flex items-center gap-2 text-[0.82rem] font-medium text-muted">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#16a34a]" />
                {service.impact}
              </p>
            </div>
            <Vignette kind={service.vignette} />
          </article>
        ))}
      </div>
    </section>
  );
}
