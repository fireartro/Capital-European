import { MessageCircleHeart } from "lucide-react";
import { TrackedAnchor } from "@/components/tracked-anchor";
import { siteConfig } from "@/lib/site-config";

export function GoogleReviewsSection({
  variant = "default"
}: {
  variant?: "default" | "split" | "compact";
}) {
  const className = variant === "default"
    ? "google-reviews-section"
    : `google-reviews-section google-reviews-section-${variant}`;

  return (
    <section className={className} aria-labelledby="google-reviews-title">
      <div className="section-container google-review-live-fallback">
        <div className="google-review-fallback-copy">
          <p className="eyebrow"><MessageCircleHeart aria-hidden="true" /> Recenzii Google</p>
          <h2 id="google-reviews-title">Ce spun clienții</h2>
          <p>Poți citi recenziile publicate de utilizatorii Google în profilul nostru Google Business.</p>
        </div>
        <TrackedAnchor
          eventName="review_click"
          eventParameters={{ placement: variant }}
          href={siteConfig.googleBusiness.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          Vezi recenziile pe Google
        </TrackedAnchor>
      </div>
    </section>
  );
}
