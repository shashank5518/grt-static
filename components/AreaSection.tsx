import { SectionWrapper } from "./SectionWrapper";

export function AreaSection() {
  return (
    <SectionWrapper
      id="area"
      eyebrow="Explore the market"
      title="Why Gurgaon?"
      description="Explore established and emerging residential markets across Gurgaon, with opportunities for both homebuyers and property investors."
      className="bg-white"
    >
      <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
          <h3 className="text-base font-semibold text-slate-900">
            Why investors like this area
          </h3>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-700">
            <li className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-(--accent)" />
              <span>
                <span className="font-semibold text-slate-900">
                  Connectivity
                </span>{" "}
                – easy access to key corridors, transit, and major employment
                hubs.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-(--accent)" />
              <span>
                <span className="font-semibold text-slate-900">Growth</span> –
                consistent demand from end-users and long-term investors.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-(--accent)" />
              <span>
                <span className="font-semibold text-slate-900">
                  Infrastructure
                </span>{" "}
                – upcoming roads, social infrastructure, and premium retail.
              </span>
            </li>
          </ul>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <p className="text-xs font-semibold tracking-wide text-slate-500">
                Best for
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-900">
                End-users + investors
              </p>
            </div>
            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <p className="text-xs font-semibold tracking-wide text-slate-500">
                Typical demand
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-900">
                Flat/Villa/Penthouse/Plot
              </p>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

