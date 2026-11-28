import packageJson from "../../package.json";

import { t } from "@/i18n";

const currentYear = new Date().getFullYear();

export const APP_CONFIG = {
  name: "Rammeo Hunt",
  version: packageJson.version,
  copyright: `© ${currentYear}, Rammeo Hunt — built on ARTEX (AGPL-3.0).`,
  meta: {
    title: t("Rammeo Hunt — Autonomous Pentest Console"),
    description: t("Console for the LLM-driven autonomous penetration testing system"),
  },
};
