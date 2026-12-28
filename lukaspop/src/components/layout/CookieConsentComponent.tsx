"use client";
import { useEffect } from "react";
import * as CookieConsent from "vanilla-cookieconsent";
import "vanilla-cookieconsent/dist/cookieconsent.css";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/lib/routes";

const CookieConsentComponent = ({
  locale,
  translation,
}: {
  locale: Locale;
  translation: Dictionary["cookieConsent"];
}) => {
  useEffect(() => {
    document.documentElement.classList.add("cc--darkmode");

    CookieConsent.run({
      onChange: function ({ changedCategories, changedServices }) {
        if (changedCategories.includes("analytics")) {
          if (CookieConsent.acceptedCategory("analytics")) {
            console.log("Analytics category was just enabled");
          } else {
            console.log("Analytics category was just disabled");
          }

          if (changedServices["analytics"]?.includes("Google Analytics")) {
            if (CookieConsent.acceptedService("Google Analytics", "analytics")) {
              console.log("Google Analytics was just enabled");
            } else {
              console.log("Google Analytics was just disabled");
            }
          }
        }
      },
      categories: {
        necessary: {
          enabled: true,
          readOnly: true,
        },
        analytics: {},
      },
      guiOptions: {
        consentModal: {
          position: "bottom center",
          layout: "cloud inline",
          flipButtons: true,
          equalWeightButtons: true,
        },
      },
      language: {
        default: locale,
        translations: { [locale]: translation },
      },
    });
  }, [locale, translation]);

  return null;
};

export default CookieConsentComponent;
