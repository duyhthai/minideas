// Transactional outbox: the idea and the words inside its drawings.
export default {
  ideas: {
    "transactional-outbox": { title: "The transactional outbox: a food order that never goes missing", gist: "Why “save the order, then send an event” can lose an order between services, and how an outbox makes sure every event arrives.", panels: [
      ["Order saved, but the kitchen never hears", "This builds on Minh’s “[A Monopoly-style game that never loses a turn](wolverine-outbox)”, with a food delivery app this time. Anna places order 418. The Order service saves it, then sends an OrderPlaced event, a short message, to a message broker, which passes it on to Payment, Restaurant, Dispatch and Notification. The server crashes in between: the order is saved, but nobody cooks it."],
      ["Swapping the steps doesn’t help", "Send the event first, then save? A crash in between does the opposite: a driver is sent for an order that doesn’t exist. Saving both all-or-nothing, in one transaction, won’t work either: the database and the broker are separate systems, and usually can’t share a transaction. Writing to two places with nothing to make sure both succeed is called a dual write."],
      ["Put the event in an outbox, in the same transaction", "The fix: Order stops sending events straight to the broker. It writes the event as a row in an outbox table, in its own database, in the same transaction as order 418. Commit, and the order and the event are saved together; fail, and both are gone. No order can sit there unannounced anymore."],
      ["The relay checks the outbox every second", "The event is in the outbox, but something still has to carry it to the broker: the relay, a separate process. Every second it asks the database “any rows not sent yet?”, sends each one to the broker and marks it sent. This is polling: easy, but an event can wait up to a second, and the database is asked again and again."],
      ["Reading the database’s log: CDC", "Most databases record each change in a log. The database keeps it to recover after a crash and to copy changes to other servers (Postgres: the WAL, MySQL: the binlog). Instead of asking the outbox table, the relay can read this log: an outbox row is sent as soon as it’s committed. No more asking every second. This is change data capture (CDC)."],
      ["A ready-made log reader: Debezium", "You don’t have to write that log reader yourself. Debezium, an open-source tool, is a common choice for it, usually sending to Kafka, a popular broker. The price: one more system to run. Debezium has to be set up and watched next to the database, while a polling relay is a few lines of your own code."],
      ["Never lost, but maybe twice", "Polling or CDC, the relay has the same weak spot. The relay sends order 418’s OrderPlaced to the broker, then crashes before marking it sent. On restart, it sends it again. The outbox promises an event is never lost, not that it arrives once: this is at-least-once delivery. If Payment acts on every copy, Anna pays twice."],
      ["The receiver remembers what it handled: the inbox", "So every event carries its own ID, and Payment keeps an inbox table of the IDs it has handled, saved in the same transaction as its record of the charge. An ID already there? Skip it. And the charge sent to the bank carries an idempotency key, as in “[Idempotency](idempotency)”. The event arrives twice, Anna pays once. A receiver like this is an idempotent consumer."],
      ["One order, many services: the saga", "Order 418 moves from stage to stage: Payment charges, Restaurant accepts, Dispatch finds a driver. Each service has its own database, so no transaction covers the whole trip. If the restaurant is sold out, the earlier steps are undone: Payment refunds, and Notification tells Anna. A chain of small transactions with undo steps like this is called a saga."],
      ["The outbox keeps a saga from stalling halfway", "Each stage of the saga is a small transaction plus an event for the next one: “charged”, “sold out”. Lose one event and the saga stalls: money taken, and no refund coming. So each stage writes its result and its event to its own outbox in one transaction, and each receiver uses an inbox, so an event that arrives twice isn’t refunded twice."],
      ["When you don’t need an outbox", "On the way, the driver’s app sends its GPS position to Anna’s map every few seconds. Losing one is fine: a newer one comes seconds later. Ask: if this event is lost, does anyone lose out? Yes, like money or orders: use an outbox. No, like a GPS position: just send it, and spare the database."],
    ]},
  },

  /* words inside the drawings (draw.js) */
  art: {
    obx: {
      order418: "order 418", save: "1. save", saved: "saved", send: "2. send event", crashCap: "order saved, but nobody hears about it",
      sendFirst: "send first, save later", sent: "event sent", notSaved: "order not saved", where: "where’s\norder 418?",
      oneTx: "one transaction?", twoSys: "two separate systems,\nno shared transaction", dualCap: "dual write: nothing makes sure both succeed",
      row418: "418 · $30", relay: "relay", ask: "any rows\nnot sent?", everySec: "every second",
      flowCap1: "one transaction: order and event saved together, or neither",
      flowCap2: "polling: easy, but the database is asked all the time",
      flowCap3: "CDC: read the log, send as soon as it commits",
      pollSide: "polling", yourCode: "your code", cdcSide: "CDC", readyMade: "ready-made", moreSys: "one more system to run",
      flowCap4: "relay crashes before marking it: the event goes twice",
      twice: "charged\ntwice?",
      first: "1st", second: "2nd", charge: "charge $30", inboxHead: "Payment’s inbox", handled: "handled", skip: "skip", already: "ID seen", inboxCap: "record the charge and the ID: one transaction",
      paid: "charged", soldOut: "sold out", notNeeded: "not needed", refund: "refund", notify: "Anna: order cancelled,\nrefunded", sagaCap: "every step has a step that undoes it",
      paidRow: "418 · charged", soldRow: "418 · sold out", sagaBoxCap: "an outbox to send, an inbox to receive",
      gps: "GPS position", gpsLose: "lose one?\na new one in seconds", direct: "send it straight",
      money: "orders, money", moneyLose: "lose one and\nsomeone pays", useOutbox: "use an outbox", gpsCap: "if this event is lost, does anyone lose out?",
    },
  },
};
