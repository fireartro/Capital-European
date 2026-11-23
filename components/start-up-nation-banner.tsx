"use client";

import { ArrowRight, GraduationCap } from "lucide-react";
import { AnalyticsLink } from "@/components/analytics-link";
import { formatStartUpNationVat, startUpNationPackageEvent, startUpNationPackageHref, startUpNationPackagePrice, startUpNationPriceBreakdown } from "@/lib/start-up-nation";
import { trackAnalyticsEvent } from "@/lib/analytics";

export function StartUpNationBanner() {
  const packageVat = formatStartUpNationVat(startUpNationPackagePrice);
  return (
    <aside className="sun-offer" aria-label="Pachet Start-Up Nation">
      <div className="sun-offer-inner">
        <GraduationCap className="sun-offer-icon" aria-hidden="true" />
        <div className="sun-offer-copy">
          <p><strong>Pachet Start-Up Nation</strong><span>Asistență opțională pentru înscrierea la curs și înființarea firmei. Cursul din program este gratuit.</span></p>
          {startUpNationPriceBreakdown && <p className="sun-offer-breakdown">{startUpNationPriceBreakdown}</p>}
        </div>
        <div className="sun-offer-actions">
          {packageVat && (
            <div className="sun-offer-price">
              <span>Pachet de asistență</span>
              <strong>{startUpNationPackagePrice} <small>lei</small></strong>
              <span>{packageVat}</span>
            </div>
          )}
        <AnalyticsLink
          className="sun-offer-link"
          href={startUpNationPackageHref}
          eventName="select_service"
          eventParameters={{ service: "pachet-start-up-nation", placement: "sitewide_banner" }}
          onClick={(event) => {
            if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || window.location.pathname !== "/contact") return;
            if (document.querySelector('.contact-form[aria-busy="true"]')) {
              event.preventDefault();
              document.getElementById("formular-contact")?.scrollIntoView({ block: "start", behavior: "auto" });
              return;
            }
            if (window.dispatchEvent(new Event(startUpNationPackageEvent, { cancelable: true }))) return;
            event.preventDefault();
            window.history.replaceState(null, "", startUpNationPackageHref);
            document.getElementById("formular-contact")?.scrollIntoView({ block: "start", behavior: "auto" });
            trackAnalyticsEvent("select_service", { service: "pachet-start-up-nation", placement: "sitewide_banner" });
          }}
        >
          Solicită oferta <ArrowRight aria-hidden="true" />
        </AnalyticsLink>
        </div>
      </div>
    </aside>
  );
}
