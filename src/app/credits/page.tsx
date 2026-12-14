import React from "react";
import { PHOTO_CREDITS } from "@/content/credits";
import { SITE_CONFIG } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: `Photo Credits | ${SITE_CONFIG.brandShown}`,
  description:
    "Attribution, source URLs and licence records for photography used on the Kairo Tours website.",
  path: "/credits",
});

export default function CreditsPage() {
  return (
    <>
      <section className="k-page-top k-bg-alt">
        <div className="k-container">
          <p className="k-eyebrow">Attribution</p>
          <h1 className="k-display-l mt-3">Photo credits</h1>
          <p className="k-body mt-4">
            Every photograph on this site is sourced under a free commercial licence from Unsplash or Pexels, or supplied directly by {SITE_CONFIG.brandRegistered}. Photos provided by Pexels and Unsplash contributors.
          </p>
        </div>
      </section>

      <section className="k-section-tight k-bg-base">
        <div className="k-container">
          <div className="k-credits-table-wrap">
            <table className="k-credits-table">
              <thead>
                <tr>
                  <th>Slot &amp; File</th>
                  <th>Photographer</th>
                  <th>Source</th>
                  <th>Licence</th>
                  <th>Date checked</th>
                </tr>
              </thead>
              <tbody>
                {PHOTO_CREDITS.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <div className="font-semibold">{item.slotUsedIn}</div>
                      <div className="k-caption mt-1">{item.fileName}</div>
                    </td>
                    <td>{item.photographer}</td>
                    <td>
                      {item.sourcePageUrl.startsWith("http") ? (
                        <a
                          href={item.sourcePageUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="k-inline-link"
                        >
                          {item.sourceName}
                        </a>
                      ) : (
                        <span>{item.sourceName}</span>
                      )}
                    </td>
                    <td>
                      {item.licenceUrl.startsWith("http") ? (
                        <a
                          href={item.licenceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="k-inline-link"
                        >
                          {item.licenceName}
                        </a>
                      ) : (
                        <span>{item.licenceName}</span>
                      )}
                    </td>
                    <td>{item.dateChecked}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
