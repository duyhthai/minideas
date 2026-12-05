export default {
  id: "software-foundations",
  date: "2026-12-02",
  by: { name: "Duy Chung", url: "https://www.linkedin.com/in/chung-khanh-duy-61914317/" },
  related: "building-with-claude",
  resources: [
    { name: "Scaling your API with rate limiters", url: "https://stripe.com/blog/rate-limiters",
      about: "How Stripe limits its API: the token bucket and the other limiters it runs" },
    { name: "429 Too Many Requests – MDN", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/429",
      about: "The 429 status code and the Retry-After header, in MDN’s web reference" },
    { name: "Exponential Backoff and Jitter", url: "https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/",
      about: "Why retries need backoff and a random extra (jitter), with charts" },
    { name: "Ensuring Reliable Payment Systems with Idempotency – DEV Community", url: "https://dev.to/budiwidhiyanto/ensuring-reliable-payment-systems-with-idempotency-2d0l",
      about: "Idempotency keys for payments, step by step, with a Java and Spring example" },
    { name: "Idempotent requests – Stripe", url: "https://docs.stripe.com/api/idempotent_requests",
      about: "How Stripe’s API uses an Idempotency-Key header: who makes the key, and how long it’s kept" },
    { name: "Designing robust and predictable APIs with idempotency", url: "https://stripe.com/blog/idempotency",
      about: "Stripe’s blog on why networks fail and how idempotency keys make retries safe" },
  ],
  ideas: [
    { slug: "rate-limiting", panels: [["rlFlood"], ["rlBucket"], ["rlReply"], ["rlBackoff"], ["rlBoth"]] },
    { slug: "idempotency", date: "2026-12-05", panels: [["idemTwice"], ["idemSafe"], ["idemKey"], ["idemTable"], ["idemRace"]] },
  ],
};
