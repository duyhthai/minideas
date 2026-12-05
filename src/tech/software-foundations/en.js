// Software foundations: the collection, its ideas and the words inside its drawings.
export default {
  collections: {
    "software-foundations": {
      title: "Software foundations",
      lede: "Patterns every developer meets sooner or later, explained from the start.",
    },
  },

  ideas: {
    "rate-limiting": { title: "Rate limits: when an API says “slow down”", gist: "Why APIs cap how often you can call them, how they count, and how to retry without making things worse.", panels: [
      ["One app floods the API", "Picture an online shop: its website, app and partners call the same API with questions like “Where’s order 418?”. Then a buggy app asks it a thousand times a minute: the server slows, and everyone else’s requests fail. So APIs cap how many requests each client may send, say 60 a minute, and turn the rest away. That cap is a rate limit."],
      ["Counting with a bucket", "A common way to count: each client gets a bucket of 10 tokens, refilled at one a second. Each request takes a token, and an empty bucket turns requests away. So a client can send 10 at once, but only one a second over time. This is a token bucket."],
      ["429: come back later", "A turned-away request gets a clear answer: status code 429, Too Many Requests, often with a Retry-After header saying how many seconds to wait. Many APIs also say how many requests you have left, in headers like X-RateLimit-Remaining, so a client can slow down before it hits the limit."],
      ["Retry, but wait longer each time", "Retrying at once only adds to the jam. A good client waits as long as Retry-After says; without it, it waits longer after each failure: 1 second, then 2, then 4. This is exponential backoff. A small random extra on each wait means clients turned away at the same moment don’t all return at the same moment."],
      ["Limits on both sides", "The services your app uses, such as payments, maps or email, limit you, more generously on a paid plan. Your own API should limit its users too, by API key, account or IP address, so one buggy app can’t slow the shop down for everyone."],
    ]},
    "idempotency": { title: "Idempotency: tap Pay twice, pay once", gist: "Why a retried payment can charge a customer twice, and how an idempotency key makes retrying safe.", panels: [
      ["Paying twice by accident", "A customer taps Pay for order 418, $30. The shop charges the card, but the reply gets lost on a weak connection, and the app keeps spinning. Did it fail? The customer can’t tell, so they tap again, and the shop charges $30 a second time."],
      ["Twice should equal once", "Some actions are safe to repeat: press a lift button three times and still only one lift comes. “Charge $30” isn’t like that, because each repeat takes another $30. An action that gives the same result whether it runs once or many times is called idempotent."],
      ["A label on each payment", "The fix starts in the app. Before the first try, it makes up a long random ID for this one payment, like a7f3…. Every time it sends this payment, a second tap or a retry, it sends the same ID. A new order gets a new ID. This ID is the idempotency key."],
      ["The server remembers", "Before charging, the shop’s server looks the key up in its table. New key: it charges the card, then saves the key with the result, “paid”. Key already there: no second charge, it just sends back the saved result. The customer’s second tap now gets “paid”, and they pay once."],
      ["Two taps at the same moment", "One catch: two taps can reach the server at the same moment, both find no key, and both charge. So before charging, the server saves the key as “processing”, and the database takes each key only once. The second request is turned away; the app retries later, waiting longer each time as in “[Rate limits](rate-limiting)”, and gets the saved result."],
    ]},
  },

  /* words inside the drawings (draw.js) */
  art: {
    rl: {
      buggy: "buggy app", flood: "1,000 a minute", api: "shop API", slow: "slow…", fail: "failed", floodCap: "one app’s flood slows the shop down for everyone",
      refill: "+1 token every second", cap: "holds 10", req: "request", pass: "goes through", empty: "empty:\nturned away", bucketCap: "a burst of 10 is fine, then one a second",
      wait: "come back in 30 seconds",
      now: "retry at once", still: "still 429", grow: "wait longer each time", ok: "200 OK",
      users: "users", shop: "shop API", outside: "payments\nAPI", youLimit: "you limit\nyour users", theyLimit: "they limit\nyou", bothCap: "every link in the chain has its own limit",
    },
    idem: {
      shop: "shop", pay: "Pay $30", lost: "reply lost", again: "Pay $30, again", statement: "card statement", order: "order 418", amount: "$30", twiceCap: "one order, charged twice",
      safe: "safe to repeat", oneLift: "one lift comes", unsafe: "not safe to repeat", charge: "charge $30", total: "$60 taken", safeCap: "idempotent: once or many times, same result",
      pay418: "pay $30 · order 418", pay419: "pay $12 · order 419", keyA: "key: a7f3", keyB: "key: c91e", first: "first try", retry: "retry", newOrder: "new order", keyCap: "same payment, same key; new payment, new key",
      retryKey: "retry · key a7f3", colKey: "key", colResult: "result", paid30: "paid $30", paid18: "paid $18", failed: "failed", card: "card", noCharge: "no 2nd charge", paid: "paid", sentBack: "saved result,\nsent back", tableCap: "seen this key? answer from the table",
      sameMoment: "same moment", tap1: "tap 1 · a7f3", tap2: "tap 2 · a7f3", colStatus: "status", processing: "processing", goesOn: "tap 1:\ncharges", later: "tap 2:\nretry later", raceCap: "each key gets in only once",
    },
  },
};
