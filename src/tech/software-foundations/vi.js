// Software foundations: the collection, its ideas and the words inside its drawings.
export default {
  collections: {
    "software-foundations": {
      title: "Kiến thức nền tảng lập trình",
      lede: "Những khái niệm lập trình viên nào rồi cũng gặp, giải thích từ đầu.",
    },
  },

  ideas: {
    "rate-limiting": { title: "Rate limit: khi API bảo bạn “chậm lại”", gist: "Vì sao API giới hạn số lần bạn gọi, chúng đếm thế nào, và cách thử lại mà không làm mọi thứ tệ thêm.", panels: [
      ["Một app gọi dồn, cả shop chậm theo", "Ví dụ có một shop online: website, app và các đối tác đều gọi chung một API, hỏi những câu như “Đơn 418 tới đâu rồi?”. Rồi một app bị lỗi hỏi câu đó cả nghìn lần mỗi phút: server chậm hẳn, requests của khách khác đều báo lỗi. Vì vậy API đặt mức trần cho mỗi client, ví dụ 60 requests mỗi phút, vượt thì từ chối. Đó là giới hạn tần suất (rate limit)."],
      ["Đếm bằng một cái xô", "Một cách đếm phổ biến: mỗi client có một cái xô chứa 10 tokens, mỗi giây được thêm 1 token. Mỗi request lấy một token; xô cạn thì request bị từ chối. Nhờ vậy client gửi dồn 10 requests một lúc được, nhưng về lâu dài chỉ được một request mỗi giây. Cách này gọi là token bucket."],
      ["429: lát nữa quay lại", "Request bị từ chối nhận được câu trả lời rõ ràng: mã trạng thái 429 Too Many Requests, thường kèm header Retry-After cho biết phải chờ bao nhiêu giây. Nhiều API còn cho biết bạn gửi được thêm bao nhiêu requests nữa, qua các header như X-RateLimit-Remaining, để client tự giảm tốc trước khi chạm ngưỡng."],
      ["Thử lại, nhưng chờ lâu dần", "Thử lại ngay chỉ làm tắc thêm. Client viết đúng cách sẽ chờ đủ số giây Retry-After yêu cầu; nếu không có header này, nó chờ lâu dần sau mỗi lần lỗi: 1 giây, rồi 2, rồi 4. Đó là lùi theo cấp số nhân (exponential backoff). Mỗi lần chờ cộng thêm chút ngẫu nhiên, để các client bị chặn cùng lúc không quay lại cùng lúc."],
      ["Giới hạn ở cả hai phía", "Các dịch vụ mà app của bạn dùng, như thanh toán, bản đồ hay gửi email, đều giới hạn bạn, gói trả phí thì hạn mức cao hơn. Ngược lại, API của bạn cũng nên giới hạn người dùng, theo API key, tài khoản hay địa chỉ IP, để một app lỗi không làm cả shop chậm theo."],
    ]},
    "idempotency": { title: "Idempotency: bấm Thanh toán hai lần, chỉ trừ tiền một lần", gist: "Vì sao gửi lại một lần thanh toán có thể trừ tiền khách hai lần, và idempotency key giúp gửi lại an toàn thế nào.", panels: [
      ["Lỡ trả tiền hai lần", "Khách bấm Thanh toán cho đơn 418, 300.000đ. Shop đã trừ tiền thẻ, nhưng phản hồi bị mất giữa đường vì mạng yếu, app cứ xoay mãi. Trả được chưa nhỉ? Khách không biết, nên bấm lại, và shop trừ thêm 300.000đ lần nữa."],
      ["Làm hai lần, kết quả như một lần", "Có những thao tác lặp lại bao nhiêu lần cũng không sao: bấm nút gọi thang máy ba lần thì vẫn chỉ một thang đến. “Trừ 300.000đ” thì khác, mỗi lần lặp lại là mất thêm 300.000đ. Thao tác chạy một lần hay nhiều lần đều cho cùng kết quả được gọi là lũy đẳng (idempotent)."],
      ["Dán nhãn cho từng lần thanh toán", "Cách sửa bắt đầu từ app. Trước lần gửi đầu tiên, app tạo một ID ngẫu nhiên thật dài cho riêng lần thanh toán này, ví dụ a7f3…. Mỗi lần gửi lại, dù khách bấm lại hay app tự thử lại, app gửi đúng ID cũ. Đơn mới thì ID mới. ID này chính là idempotency key."],
      ["Server ghi nhớ", "Trước khi trừ tiền, server của shop tra key trong bảng của mình. Key mới: trừ tiền thẻ, rồi lưu key cùng kết quả “đã trả”. Key đã có: không trừ lần nữa, chỉ gửi lại kết quả đã lưu. Lần bấm thứ hai của khách giờ nhận về “đã trả”, và khách chỉ trả tiền một lần."],
      ["Hai lần bấm cùng lúc", "Còn một kẽ hở: hai lần bấm có thể tới server cùng lúc, cả hai đều chưa thấy key, và cả hai đều trừ tiền. Vì vậy trước khi trừ tiền, server lưu key với trạng thái “đang xử lý”, và database chỉ nhận mỗi key một lần. Request thứ hai bị từ chối; app thử lại sau, chờ lâu dần như trong bài “[Rate limit](rate-limiting)”, và nhận về kết quả đã lưu."],
    ]},
  },

  /* words inside the drawings (draw.js) */
  art: {
    rl: {
      buggy: "app bị lỗi", flood: "1.000 lần/phút", api: "API của shop", slow: "chậm…", fail: "lỗi", floodCap: "chỉ một app, mà ai cũng bị chậm",
      refill: "+1 token mỗi giây", cap: "tối đa 10", req: "request", pass: "đi qua", empty: "xô cạn:\nbị từ chối", bucketCap: "gửi dồn 10 cái được, sau đó mỗi giây một",
      wait: "30 giây nữa quay lại",
      now: "thử lại ngay", still: "vẫn 429", grow: "chờ lâu dần", ok: "200 OK",
      users: "người dùng", shop: "API của shop", outside: "API\nthanh toán", youLimit: "shop giới hạn\nngười dùng", theyLimit: "API thanh toán\ngiới hạn shop", bothCap: "chặng nào cũng có giới hạn riêng",
    },
    idem: {
      shop: "shop", pay: "Thanh toán 300.000đ", lost: "mất phản hồi", again: "bấm lại lần nữa", statement: "sao kê thẻ", order: "đơn 418", amount: "300.000đ", twiceCap: "một đơn, trừ tiền hai lần",
      safe: "lặp lại vẫn ổn", oneLift: "chỉ một thang đến", unsafe: "lặp lại là mất tiền", charge: "trừ 300.000đ", total: "mất 600.000đ", safeCap: "lũy đẳng: chạy một hay nhiều lần, kết quả như nhau",
      pay418: "trả 300.000đ · đơn 418", pay419: "trả 120.000đ · đơn 419", keyA: "key: a7f3", keyB: "key: c91e", first: "lần đầu", retry: "gửi lại", newOrder: "đơn mới", keyCap: "cùng lần thanh toán, cùng key; lần mới, key mới",
      retryKey: "gửi lại · key a7f3", colKey: "key", colResult: "kết quả", paid30: "đã trả 300.000đ", paid18: "đã trả 180.000đ", failed: "thất bại", card: "thẻ", noCharge: "không trừ lần 2", paid: "đã trả", sentBack: "gửi lại\nkết quả đã lưu", tableCap: "key đã có? trả lời từ bảng",
      sameMoment: "cùng lúc", tap1: "lần 1 · a7f3", tap2: "lần 2 · a7f3", colStatus: "trạng thái", processing: "đang xử lý", goesOn: "lần 1:\ntrừ tiền", later: "lần 2:\nthử lại sau", raceCap: "mỗi key chỉ vào được một lần",
    },
  },
};
