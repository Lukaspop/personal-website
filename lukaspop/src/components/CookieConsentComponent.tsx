"use client";
import { useEffect } from "react";
import * as CookieConsent from "vanilla-cookieconsent";
import "vanilla-cookieconsent/dist/cookieconsent.css";
import { getDictionary, type Locale } from "@/i18n";

const CookieConsentComponent = ({ locale }: { locale: Locale }) => {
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
        translations: { [locale]: getDictionary(locale).cookieConsent },
      },
    });
  }, [locale]);

  return null;
};

export default CookieConsentComponent;
