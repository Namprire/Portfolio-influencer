import { SocialFollowerCounts } from "@/src/components/SocialFollowerCounts";

export function ProofStrip() {
  return (
    <section className="proofSection container" aria-label="Creator proof">
      <div className="proofStrip">
        <SocialFollowerCounts />
        <div className="proofCell">
          <strong>71M+</strong>
          <span>Views across selected work</span>
        </div>
        <div className="proofCell">
          <strong>100+</strong>
          <span>Brand campaigns</span>
        </div>
      </div>
    </section>
  );
}
