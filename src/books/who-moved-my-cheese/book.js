// Who Moved My Cheese?: a card stack only, Vietnamese only, no full review. Drafted from the Vietnamese edition
// (First News, 2005: Ai lấy miếng pho mát của tôi?). Two parts:
// - panels 1–8 say what the book says, in its order: the maze and the cheese, getting comfortable, the cheese running out,
//   holding on, fear, sniffing the cheese, letting go, the writing on the wall. Quotes use the edition's wording.
// - panels 9–14 are the writer's own take, in their voice: what the book leaves out (who moved the cheese, careful change,
//   cheese on a trap), Deepak Malhotra's answer I Moved Your Cheese (2011), and the writer's thesis that "Ai" (who)
//   is now also AI. The abstract is theirs too.
// Vietnamese only: the "Ai / AI" play on words the stack is built on only works in Vietnamese.
// Note on the edition: it swaps the two little people's names in places (its foreword makes Ù Lì the one who resists
// and Chậm Chạp the one who adapts, but some story passages have Chậm Chạp covering his ears). The cards follow the foreword.
// panels: [drawing, ...args] from draw.js.

export default {
  slug: "who-moved-my-cheese",
  author: "Spencer Johnson",
  by: "Sang Nguyen",
  added: "2026-12-09", // the day it goes on Minideas: change it if it goes live later
  related: "ai-fundamentals",
  cover: "cover.jpg", // the publisher's front cover, from the Vietnamese ebook
  panels: [["wmMaze"], ["wmComfort"], ["wmShrink"], ["wmHold"], ["wmFear"], ["wmSniff"], ["wmLetGo"], ["wmWall"],
    ["wmWho"], ["wmCareful"], ["wmTrap"], ["wmOutside"], ["wmAskAI"], ["wmBoth"]],
  vi: {
    title: "Ai lấy miếng pho mát của tôi?",
    edition: "First\u00a0News · NXB\u00a0Tổng\u00a0hợp\u00a0TP.\u00a0Hồ\u00a0Chí\u00a0Minh · Nguyễn\u00a0Văn\u00a0Phước, Phương\u00a0Anh, Tâm\u00a0Hằng, Ngọc\u00a0Hân dịch",
    abstract: "Câu hỏi trên bìa sách, cuốn sách trả lời bằng một lời khuyên: đừng hỏi ai lấy, cứ chạy đi tìm pho mát mới. Hôm nay, chữ “Ai” còn đọc được là AI. Đây là những gì sách dạy, chỗ nó còn thiếu, và vì sao thời AI cần vừa đánh hơi sớm, vừa hỏi ai đang dời pho mát.",
    panels: [
      ["Pho Mát và Mê Cung", "Hai chú chuột Đánh Hơi, Nhanh Nhẹn và hai người tí hon Chậm Chạp, Ù Lì ngày ngày chạy vào Mê Cung tìm Pho Mát. Pho Mát là thứ ta muốn có trong đời: một công việc tốt, sức khỏe, tình yêu, sự bình an. Mê Cung là nơi ta đi tìm nó: công ty, gia đình, xã hội, cả cách ta suy nghĩ."],
      ["Kho Pho Mát P và sự tự mãn", "Tìm được Kho Pho Mát P, hai người tí hon dậy muộn hơn một chút, cởi giày treo lên, dọn nhà về gần đó và viết lên tường: “Pho Mát là Hạnh phúc, là Ý nghĩa của cuộc sống chúng ta!”. Hai chú chuột thì vẫn đeo giày sẵn trên cổ, sáng nào cũng đánh hơi xem có gì khác hôm qua không."],
      ["Pho mát không mất trong một đêm", "Một sáng, kho trống trơn. Hai chú chuột không hề lúng túng: ngày nào chúng cũng thấy nguồn Pho Mát vơi đi, nên xỏ giày chạy ngay vào Mê Cung. Hai người tí hon thì chẳng để ý gì. Ù Lì gào lên: “Ai đã lấy Pho Mát của tôi?”, như thể la thật to thì ai đó sẽ mang trả lại."],
      ["Càng quan trọng, càng giữ chặt", "Hôm sau, họ vẫn quay lại kho trống, mong một phép màu. Ù Lì phân tích mãi: “Tại sao người ta lại đối xử với tôi như thế này?”. Chậm Chạp viết lên tường: “Miếng Pho Mát càng quan trọng bao nhiêu thì người ta càng muốn giữ chặt nó bấy nhiêu.” Thứ ta đặt cả tương lai vào là thứ khó buông nhất."],
      ["Nếu không sợ, bạn sẽ làm gì?", "Đói và mệt, Chậm Chạp quyết định đi tìm. Trước lối rẽ chưa từng đi, cậu viết: “Bạn sẽ làm gì nếu không cảm thấy sợ những điều sắp sửa xảy đến với mình?” Sách không bảo nỗi sợ luôn xấu: sợ vừa đủ thì thúc ta hành động kịp thời, sợ quá mức mới khiến ta đứng yên."],
      ["Ngửi pho mát mỗi ngày", "Trên đường đi, Chậm Chạp hiểu ra pho mát không biến mất trong một đêm, chỉ là cậu đã không để ý. Cậu viết: “Phải thường xuyên quan sát kho Pho Mát của mình để biết khi nào nó không còn dùng được nữa.” Như hai chú chuột: kiểm tra mỗi ngày thì thay đổi không còn là cú sốc."],
      ["Buông kho cũ", "Tìm được vài mẩu pho mát mới, Chậm Chạp mang về cho bạn. Ù Lì từ chối: “Chắc là tôi không thích loại Pho Mát mới này đâu. Tôi ăn không quen.” Chậm Chạp quay đi một mình, và viết: “Càng nhanh chóng bỏ kho Pho Mát cũ, thì người ta càng sớm tìm thấy những miếng Pho Mát mới.”"],
      ["Những dòng chữ trên tường", "Ở Kho Pho Mát M, Chậm Chạp viết lại những gì đã học:\n- Thay Đổi là điều luôn diễn ra.\n- Chuẩn bị cho thay đổi: thường xuyên ngửi pho mát.\n- Thích ứng nhanh: bỏ kho cũ càng sớm, tìm kho mới càng nhanh.\n- Tận hưởng thay đổi, và sẵn sàng thay đổi lần nữa.\nVì “Những kho Pho Mát không ngừng di chuyển.”"],
      ["Câu hỏi trên bìa, sách không trả lời", "Đến đây là phần mình phản biện. Tựa sách hỏi “ai lấy”, nhưng cả cuốn sách không trả lời: pho mát cứ tự vơi đi như thời tiết. Ngoài đời, pho mát không tự đi; có người dời nó: ban giám đốc, thị trường, một chính sách. Vậy mà người hỏi câu ấy, Ù Lì, lại bị vẽ thành kẻ than vãn."],
      ["Thay đổi, nhưng phải cẩn thận", "Sách khen hai chú chuột vì chúng “không quen phân tích quá sâu vào một vấn đề”. Nhưng chính sách cũng kể chuột từng lạc hướng, va đầu vào tường. Chạy vội vào lối mới có khi chỉ là đổi ngõ cụt này lấy ngõ cụt khác. Thay đổi là cần, nhưng hãy đánh hơi trước, rồi mới chạy."],
      ["Có pho mát, cũng có bẫy", "Sách coi mọi kho mới là đích đến. Ngoài đời, có những miếng pho mát đặt sẵn trên bẫy: lời mời việc lương cao bất thường, khóa học hứa giàu nhanh, một cơn sốt ai cũng đổ xô theo. Đi tìm pho mát mới là đúng, nhưng trước khi cắn, hãy nhìn xem nó đang nằm trên cái gì."],
      ["Hỏi về chính Mê Cung", "Năm 2011, Deepak Malhotra viết cuốn đáp lời *I Moved Your Cheese*, cho “những ai không chịu sống như chuột trong mê cung của người khác”. Ở đó, chuột không chỉ chạy theo pho mát mà hỏi: ai xây Mê Cung, ai đặt pho mát, có lối ra không? Thích nghi với luật chơi là một cách; đôi khi ta có thể đổi luật chơi."],
      ["Thời AI: hỏi Ai, AI trả lời", "Hôm nay, câu hỏi trên bìa có lời đáp mới. Ai lấy miếng pho mát của tôi? AI: viết, dịch, vẽ, viết code, trả lời khách hàng đang dần chuyển sang máy. Và như Kho Pho Mát P, nó vơi dần chứ không mất trong một đêm. Kho mới ở đâu? Nhiều người cũng đang hỏi chính AI."],
      ["AI vừa là ai, vừa là A.I.", "Thời AI cần cả hai. Vẫn đánh hơi sớm và học công cụ mới, như Đánh Hơi và Nhanh Nhẹn. Nhưng cũng phải hỏi ai đang dời pho mát, và theo luật chơi nào. Vì AI vừa là “ai”, những người ra quyết định đứng sau, vừa là A.I., công cụ, và cũng có thể là con đường dẫn tới kho pho mát mới."],
    ],
    captions: { "cover.jpg": "Bìa trước, bản tiếng Việt (First\u00a0News)" },
    labels: {
      maze: "Mê Cung", names: ["Đánh Hơi", "Nhanh Nhẹn", "Chậm Chạp", "Ù Lì"],
      sign: "Pho Mát là\nHạnh phúc!", comfortL: "tí hon: treo giày lên", comfortR: "chuột: giày đeo sẵn",
      days: ["ngày 1", "ngày 2", "ngày 3", "ngày 4", "ngày 5"], shrinkSay: "Ai đã lấy\nPho Mát của tôi?", shrinkRun: "chuột:\nchạy đi ngay",
      holdKho: "Kho Pho Mát P", holdNote: "trống trơn, vẫn đứng chờ phép màu",
      fearThink: "Nếu không sợ,\nmình sẽ làm gì?", fearOld: "lối quen: trống rỗng", fearNew: "lối mới: chưa biết",
      fresh: "tươi", aging: "đang cũ đi", mold: "mốc", sniffNote: "ngửi mỗi ngày, biết sớm khi nào cần đi",
      letOld: "“ăn không quen”", letNew: "đi tìm kho mới",
      wallHead: "Những kho Pho Mát\nkhông ngừng di chuyển.", wallNote: "Kho Pho Mát M",
      whoBook: "sách: pho mát tự vơi", whoReal: "thực tế: có người dời", whoQ: "ai?",
      carefulRush: "lao đi: đâm ngõ cụt", carefulSniff: "ngửi trước, rồi chạy",
      trapReal: "kho mới thật", trapBait: "pho mát trên bẫy", trapNote: "nhìn kỹ trước khi cắn",
      outIn: "trong Mê Cung:\nchạy theo pho mát", outOut: "ra ngoài nhìn:\nai xây Mê Cung?",
      askQ: "Ai lấy miếng\npho mát của tôi?", askA: "A.I.", askNew: "kho mới?", askNote: "AI lấy pho mát, AI cũng chỉ đường",
      bothSniff: "đánh hơi sớm,\nhọc công cụ mới", bothRules: "luật chơi", bothAsk: "hỏi ai dời pho mát,\ntheo luật nào", bothEq: "AI = ai + A.I.",
    },
  },
};
