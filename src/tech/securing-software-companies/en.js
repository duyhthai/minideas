// Securing a software company: the idea and the words inside its drawings.
export default {
  ideas: {
    "securing-software-companies": { title: "When attackers have AI, how long do you have to patch?", gist: "AI helps attackers find and exploit flaws faster than ever. A few habits help a software team close the doors first.", panels: [
      ["Attackers have AI too", "A popular library announces a flaw. Attackers used to need time to understand it and write an exploit, so teams had days, sometimes weeks, to patch. Now AI does that part fast, then scans the whole internet for servers still exposed. Defense has to get faster, and more automatic, too."],
      ["How attackers get in", "Even with AI, attacks follow a few familiar steps. Find an open door, like an old test server everyone forgot. Get in through an unpatched flaw, or a leaked password or key. Move on to production, then steal customer data or encrypt it for a ransom (ransomware). Each card that follows cuts one link."],
      ["Find: know what you run", "You can’t patch a server you’ve forgotten. List everything the company runs: cloud accounts, domains, servers, and the libraries inside your product (that list of libraries is called an SBOM). Then scan for flaws continuously, from the outside, the way attackers do: that old test server is still open to the internet."],
      ["Patch: what faces the internet comes first", "No team patches everything in a day. Sort by two questions: does it face the internet, and is the flaw already being exploited (public lists track this)? A VPN with an exploited flaw: patch now. An internal build machine with a severity score (CVSS) of 9.8 that nobody exploits yet: patch it later."],
      ["A password isn’t enough", "Passwords leak every way: reused on another site, spilled in a breach, typed into a fake page. Whoever holds a developer’s repo or cloud account holds the keys to production. So require multi-factor authentication (MFA): signing in takes one more step on your own device. Everyone, admins first."],
      ["Passkeys: a fake page gets nothing", "One-time codes can still be phished: a fake githuh.com asks for one, the developer types it, and the attacker uses it on the real site at once. A passkey (the FIDO2 standard) has nothing to type. It’s tied to the real site’s domain, so a fake page gets nothing. Start with repos, cloud and admin accounts."],
      ["Keep secrets out of the code", "An API key committed to a repo stays in its git history, even after a later commit deletes it, and bots scan public repos for exactly that. Keep secrets in a vault (a secrets manager) that code reads at run time, scan every commit for secrets, rotate keys regularly, and at once if one might have leaked."],
      ["Every permission opens one door", "Give each person and token only what it needs: developers can read production logs but not write to the database; the CI token deploys one service. That’s least privilege. Split the network into zones too: staging can’t reach production. An attacker who gets into the old test server is stuck there."],
      ["Put security in the pipeline", "Checks done by hand get skipped sooner or later. Let the CI/CD pipeline, the steps that run on every pull request, check security too: libraries with known flaws, secrets slipped into the code, familiar bugs like SQL injection. If it fails, it doesn’t merge, and nobody has to remember."],
      ["Respond without waiting for people", "3 a.m.: the CI token is used from an unfamiliar country and starts downloading data. Attackers with AI don’t sleep, so the first response has to be a machine’s: revoke the token, isolate the server, then page whoever is on call. Write and test each automatic response in advance."],
      ["Prepare for the worst day", "No defense is airtight. Write the incident plan in advance: who decides, who isolates, how customers hear about it. Back up databases and repos somewhere cut off from the network (offline), so ransomware can’t encrypt the backups too. And practice restoring: a backup you’ve never restored is a backup you don’t have."],
    ] },
  },

  art: {
    sec: {
      hacker: "attacker", internet: "internet", company: "company", laptop: "dev laptop", staging: "staging", data: "data", oldServer: "old test\nserver", backup: "backup",
      chainCap: "1 find a door · 2 get in · 3 move on · 4 take the data",
      forgot: "forgotten", outside: "from the\noutside", findCap: "what isn’t on the list never gets patched",
      stuck: "stuck here", limitCap: "staging can’t reach production",
      encrypted: "encrypted", restored: "restore tested", backupCap: "an offline backup ransomware can’t reach",
      byHand: "attacker by hand", withAI: "attacker with AI", announced: "flaw announced", patched: "patched", closed: "door closed", exploited: "exploited", clockCap: "AI shrinks the time you have to patch",
      exploitedQ: "being exploited?", internetQ: "facing the internet?", yes: "yes", no: "no", already: "yes", notYet: "no", now: "patch now", soon: "patch soon", later: "patch later", build: "internal\nbuild machine", cvss: "CVSS 9.8",
      signIn: "sign in", password: "password", step2: "step 2:\nconfirm", blocked: "blocked", isItYou: "is this\nyou?", mfaCap: "the password alone doesn’t get in",
      otpSide: "one-time code", pkSide: "passkey", realSite: "real site", otpCap: "the code is replayed\non the real site", noAnswer: "no answer", pkCap: "answers the real\ndomain only",
      inCode: "in the code", inVault: "in a vault", delKey: "remove key", addConfig: "add config", stillThere: "the key is still\nin the history", rotate: "rotate keys regularly",
      libs: "known flaws", secrets: "leaked keys", bugs: "common bugs", blockedKey: "blocked:\nleaked key", pipeCap: "if it fails, it doesn’t merge",
      alert: "CI token,\nodd location", auto: "automatic", revoke: "revoke token", isolate: "isolate server", page: "page on-call", respondCap: "the machine responds first, people review after",
    },
  },
};
