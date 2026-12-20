export default {
  slug: "securing-software-companies",
  date: "2026-12-20",
  by: { name: "Duy Chung", url: "https://www.linkedin.com/in/chung-khanh-duy-61914317/" },
  related: "claude-code-rules",
  panels: [["secClock"], ["secMap", 1], ["secMap", 2], ["secPatch"], ["secMfa"], ["secPasskey"], ["secSecret"], ["secMap", 3], ["secPipeline"], ["secRespond"], ["secMap", 4]],
  resources: [
    { name: "Known Exploited Vulnerabilities Catalog – CISA", url: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog",
      about: "The public list of flaws attackers are already exploiting, to decide what to patch first" },
    { name: "FIDO Passkeys: Passwordless Authentication – FIDO Alliance", url: "https://fidoalliance.org/passkeys/",
      about: "What passkeys are and why a fake sign-in page can’t phish them" },
    { name: "Secrets Management – OWASP Cheat Sheet Series", url: "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html",
      about: "Keeping keys and passwords out of code: storing, rotating and detecting leaked secrets" },
    { name: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/",
      about: "The most common security flaws in web applications, the ones pipeline scans look for" },
    { name: "#StopRansomware Guide – CISA", url: "https://www.cisa.gov/stopransomware/ransomware-guide",
      about: "Preparing for ransomware, offline backups included, and a checklist for responding to an attack" },
  ],
};
