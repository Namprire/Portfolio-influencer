import { portfolio } from "@/src/content/portfolio";

type Audience = typeof portfolio.audience;

export function AudienceSnapshot({ audience }: { audience: Audience }) {
  return (
    <section
      className="audienceSection container"
      id="audience"
      aria-labelledby="audience-title"
    >
      <div className="sectionHeader">
        <div>
          <p className="eyebrow">Decision-useful demographics</p>
          <h2 id="audience-title">Audience snapshot</h2>
        </div>
        <p>A young, international audience with strong reach across key English-speaking markets.</p>
      </div>
      <div className="audienceGrid">
        <dl className="audiencePrimary">
          <dt>{audience.age.label}</dt>
          <dd>{audience.age.value}</dd>
        </dl>
        <dl className="audienceList">
          {audience.gender.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
        <dl className="audienceList audienceMarkets">
          {audience.markets.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
