// Transactional outbox: the idea and the words inside its drawings.
export default {
  ideas: {
    "transactional-outbox": { title: "Transactional outbox: đơn đồ ăn đã đặt thì không thất lạc", gist: "Vì sao “lưu đơn rồi gửi event” có thể làm thất lạc đơn giữa các dịch vụ, và outbox giữ cho mọi event tới nơi thế nào.", panels: [
      ["Đơn đã lưu, nhưng quán không hề hay biết", "Bài này mở rộng từ bài “[Game Cờ Tỷ Phú không bao giờ mất lượt](wolverine-outbox)” của Minh, lần này với một app giao đồ ăn. Lan đặt đơn 418. Dịch vụ Order lưu đơn vào database, rồi gửi event OrderPlaced, một tin nhắn ngắn, lên message broker để chuyển tiếp cho Payment, Restaurant, Dispatch và Notification. Server sập giữa hai bước: đơn đã lưu, nhưng không ai nấu."],
      ["Đổi thứ tự cũng không cứu được", "Gửi event trước rồi mới lưu đơn? Sập giữa chừng thì thành ngược lại: tài xế được gọi tới lấy một đơn không hề có. Lưu cả hai theo kiểu được cả hoặc không, trong một transaction, cũng không được: database và message broker là hai hệ thống riêng, thường không chung transaction được. Ghi vào hai nơi mà không gì bảo đảm cả hai cùng xong được gọi là ghi kép (dual write)."],
      ["Bỏ event vào outbox, chung transaction với đơn", "Cách giải: Order thôi gửi event thẳng lên broker. Nó ghi event thành một dòng trong bảng outbox (hộp thư đi), nằm ngay trong database của mình, chung một transaction với đơn 418. Commit thì đơn và event cùng được lưu; lỗi thì cả hai cùng biến mất. Không còn đơn nào nằm im mà không ai hay."],
      ["Relay hỏi outbox mỗi giây", "Event đã nằm trong outbox, nhưng vẫn cần ai đó mang nó lên broker: đó là relay, một tiến trình chạy riêng. Cứ mỗi giây relay hỏi database “có dòng nào chưa gửi không?”, gửi từng dòng lên broker, rồi đánh dấu đã gửi. Cách này gọi là hỏi định kỳ (polling): dễ làm, nhưng event có thể trễ tới một giây, và database bị hỏi liên tục."],
      ["Đọc nhật ký của database: CDC", "Hầu hết database đều ghi mọi thay đổi vào một cuốn nhật ký. Database giữ nhật ký này để khôi phục sau khi sập và để chép thay đổi sang máy khác (Postgres: WAL, MySQL: binlog). Thay vì hỏi bảng outbox, relay có thể đọc thẳng nhật ký này: dòng outbox vừa commit là được gửi đi ngay. Không còn phải hỏi mỗi giây. Cách này gọi là change data capture (CDC)."],
      ["Đọc nhật ký bằng công cụ có sẵn: Debezium", "Bạn không phải tự viết phần đọc nhật ký này. Debezium, một công cụ mã nguồn mở, hay được dùng cho việc này, thường gửi lên Kafka, một message broker phổ biến. Đổi lại, có thêm một hệ thống phải vận hành. Debezium phải được cài đặt và theo dõi bên cạnh database, còn relay hỏi định kỳ chỉ là vài dòng code của chính bạn."],
      ["Không mất, nhưng có thể tới hai lần", "Hỏi định kỳ hay CDC, relay đều có chung một điểm yếu. Relay gửi event OrderPlaced của đơn 418 lên broker, rồi sập trước khi kịp đánh dấu đã gửi. Chạy lại, nó gửi thêm lần nữa. Outbox bảo đảm event không bị mất, chứ không bảo đảm mỗi event chỉ tới một lần: kiểu bảo đảm ít nhất một lần (at-least-once). Nếu Payment cứ thế xử lý, Lan bị trừ tiền hai lần."],
      ["Bên nhận nhớ những gì đã xử lý: inbox", "Vì vậy mỗi event mang một ID riêng, và Payment giữ một bảng inbox ghi ID những event đã xử lý, chung một transaction với bản ghi trừ tiền. ID đã có thì bỏ qua. Còn lệnh trừ tiền gửi sang ngân hàng thì mang idempotency key, như trong bài “[Idempotency](idempotency)”. Event tới hai lần, Lan vẫn chỉ trả tiền một lần. Bên nhận như vậy gọi là bên nhận lũy đẳng (idempotent consumer)."],
      ["Một đơn, nhiều dịch vụ: saga", "Đơn 418 đi qua từng chặng: Payment trừ tiền, Restaurant nhận đơn, Dispatch tìm tài xế. Mỗi dịch vụ có database riêng, nên không transaction nào bao trọn cả chuyến. Nếu quán báo hết món, các bước trước phải được làm ngược lại: Payment hoàn tiền, và Notification báo cho Lan. Một chuỗi transaction nhỏ kèm các bước làm ngược lại như vậy gọi là saga."],
      ["Outbox giữ cho saga không kẹt giữa chừng", "Mỗi chặng của saga là một transaction nhỏ cộng một event báo cho chặng sau: “đã trừ tiền”, “hết món”. Mất một event là saga kẹt luôn: tiền đã trừ mà không ai hoàn. Nên mỗi chặng ghi kết quả và event vào outbox của mình trong cùng một transaction, và mỗi bên nhận dùng inbox, để một event tới hai lần không thành hai lần hoàn tiền."],
      ["Khi nào không cần outbox", "Trên đường giao, app của tài xế gửi vị trí GPS mỗi vài giây lên bản đồ của Lan. Mất một vị trí cũng không sao: vài giây sau đã có vị trí mới. Hãy hỏi: mất event này thì có ai thiệt không? Có, như tiền hay đơn hàng: dùng outbox. Không, như một vị trí GPS: cứ gửi thẳng, đỡ cho database."],
    ]},
  },

  /* words inside the drawings (draw.js) */
  art: {
    obx: {
      order418: "đơn 418", save: "1. lưu", saved: "đã lưu", send: "2. gửi event", crashCap: "đơn đã lưu, nhưng không ai nhận được tin",
      sendFirst: "gửi trước, lưu sau", sent: "event đã đi", notSaved: "đơn chưa lưu", where: "đơn 418\nở đâu?",
      oneTx: "gói vào một transaction?", twoSys: "hai hệ thống riêng,\nkhông chung transaction", dualCap: "ghi kép: không gì bảo đảm cả hai cùng xong",
      row418: "418 · 300.000đ", relay: "relay", ask: "có dòng nào\nchưa gửi?", everySec: "mỗi giây",
      flowCap1: "một transaction: đơn và event cùng lưu, hoặc cùng không",
      flowCap2: "polling: dễ làm, nhưng database bị hỏi liên tục",
      flowCap3: "CDC: đọc nhật ký, commit xong là gửi",
      pollSide: "hỏi định kỳ (polling)", yourCode: "code của bạn", cdcSide: "CDC", readyMade: "có sẵn", moreSys: "thêm một hệ thống phải vận hành",
      flowCap4: "relay sập trước khi đánh dấu: event đi hai lần",
      twice: "trừ tiền\nhai lần?",
      first: "lần 1", second: "lần 2", charge: "trừ 300.000đ", inboxHead: "inbox của Payment", handled: "đã xử lý", skip: "bỏ qua", already: "ID đã có", inboxCap: "ghi khoản trừ và ID: chung một transaction",
      paid: "đã trừ tiền", soldOut: "hết món", notNeeded: "khỏi tìm", refund: "hoàn tiền", notify: "Lan: đơn bị hủy,\nđã hoàn tiền", sagaCap: "mỗi bước có một bước làm ngược lại",
      paidRow: "418 · đã trừ", soldRow: "418 · hết món", sagaBoxCap: "outbox để gửi đi, inbox để nhận về",
      gps: "vị trí GPS", gpsLose: "mất một cái?\nvài giây có cái mới", direct: "gửi thẳng",
      money: "đơn, tiền", moneyLose: "mất là có\nngười thiệt", useOutbox: "dùng outbox", gpsCap: "mất event này, có ai thiệt không?",
    },
  },
};
