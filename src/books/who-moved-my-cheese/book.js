// Who Moved My Cheese?: a card stack only, Vietnamese only, no full review. Drafted from the Vietnamese edition
// (First News, 2005: Ai lấy miếng pho mát của tôi?). Three parts:
// - panels 1–9 say what the book says, one idea per card, with the story as the example: the four characters as four
//   sides of us, what the cheese and the maze stand for, success turning into complacency, change coming slowly, holding
//   on, fear, picturing the new cheese, not being able to change someone else, and still sniffing at the new station.
//   Quotes use the edition's wording.
// - panel 10 is what the writer finds good in it: the foreword's story of Charlie Jones.
// - panels 11–14 are the writer's own take, in their voice, from the points they gave: the book never answers its own
//   question, change but carefully (some cheese sits on a trap), Deepak Malhotra's answer I Moved Your Cheese (2011),
//   and "Ai" (who) being AI today. The abstract is theirs too.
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
  panels: [["wmFour"], ["wmMaze"], ["wmComfort"], ["wmShrink"], ["wmHold"], ["wmFear"], ["wmPicture"], ["wmLetGo"], ["wmWall"],
    ["wmShare"], ["wmWho"], ["wmTrap"], ["wmOutside"], ["wmAskAI"]],
  vi: {
    title: "Ai lấy miếng pho mát của tôi?",
    edition: "First\u00a0News · NXB\u00a0Tổng\u00a0hợp\u00a0TP.\u00a0Hồ\u00a0Chí\u00a0Minh · Nguyễn\u00a0Văn\u00a0Phước, Phương\u00a0Anh, Tâm\u00a0Hằng, Ngọc\u00a0Hân dịch",
    abstract: "Tựa sách là một câu hỏi: ai lấy miếng pho mát của tôi? Sách khuyên đừng mất công hỏi, cứ đi tìm pho mát mới. Thời AI, câu hỏi ấy đáng hỏi lại, vì chữ “Ai” giờ còn đọc được là AI.",
    panels: [
      ["Bốn nhân vật, bốn phần trong ta", "Truyện có hai chú chuột, Đánh Hơi và Nhanh Nhẹn, và hai người tí hon, Chậm Chạp và Ù Lì. Sách nói rõ đây không phải bốn kiểu người, mà là bốn phần trong mỗi chúng ta: lúc ta sớm phát hiện thay đổi, lúc ta hành động ngay, lúc ta chống lại vì sợ điều tồi tệ hơn, và lúc ta thích nghi khi thấy thay đổi mang lại điều tốt hơn."],
      ["Pho Mát và Mê Cung", "Pho Mát là thứ ta muốn có để thấy hạnh phúc: một công việc tốt, sức khỏe, một tình yêu, sự bình an. Mê Cung là nơi ta đi tìm nó: gia đình, nhà trường, nơi ta sống và làm việc, và cả “mê cung trong chính cách suy nghĩ của chúng ta”. Mỗi người có một miếng Pho Mát của riêng mình."],
      ["Thành công sinh tự mãn", "Tìm được Kho Pho Mát P, hai người tí hon dậy muộn dần, cởi giày treo lên, và nghĩ Pho Mát ở đó là của riêng mình. Sách gọi tên điều này: “lòng tự tin của Chậm Chạp và Ù Lì nhanh chóng biến thành tính tự mãn”. Hai chú chuột thì sáng nào cũng đánh hơi xem có gì khác hôm qua không."],
      ["Thay đổi đến từ từ", "Kho P không hết trong một đêm: Pho Mát vơi dần, rồi mốc meo, mà hai người tí hon không để ý. Hai chú chuột đã thấy, nên khi kho trống chúng lên đường ngay, còn Ù Lì chỉ biết gào lên “Ai đã lấy Pho Mát của tôi?”. Về sau Chậm Chạp viết: “Phải thường xuyên quan sát kho Pho Mát của mình để biết khi nào nó không còn dùng được nữa.”"],
      ["Càng quan trọng, càng giữ chặt", "Pho Mát càng gắn với hạnh phúc và tương lai, ta càng khó chấp nhận nó đã mất. Hai người tí hon ngày nào cũng quay lại kho trống chờ một phép màu, và Ù Lì phân tích mãi “Tại sao người ta lại đối xử với tôi như thế này?”. Chậm Chạp viết: “Miếng Pho Mát càng quan trọng bao nhiêu thì người ta càng muốn giữ chặt nó bấy nhiêu.”"],
      ["Nỗi sợ giữ chân ta", "Thứ giữ Chậm Chạp lại kho trống là nỗi sợ những gì chưa biết trong Mê Cung. Cậu tự hỏi: “Bạn sẽ làm gì nếu không cảm thấy sợ những điều sắp sửa xảy đến với mình?” Sách không bảo nỗi sợ luôn xấu, vì nó có thể thúc ta hành động. Bước đi rồi, cậu viết: “Khi vượt lên nỗi sợ hãi của chính mình, bạn sẽ cảm thấy không bị trói buộc nữa.”"],
      ["Hình dung pho mát mới", "Giữa Mê Cung, Chậm Chạp hình dung mình đang thưởng thức pho mát mới, dù chưa thấy nó đâu. Hình ảnh càng rõ, cậu càng tin mình sẽ tìm ra. Cậu viết: “Việc tưởng tượng ra mình đang thưởng thức những miếng Pho Mát Mới - ngay cả khi chưa tìm ra nó - sẽ dẫn đường đưa ta tới đó nhanh hơn.”"],
      ["Không ai thay đổi thay người khác", "Chậm Chạp mang vài mẩu pho mát mới về cho bạn, nhưng Ù Lì từ chối: “Tôi ăn không quen.” Cậu từng cố thay đổi bạn mình mà không được, và hiểu rằng “Không ai có thể làm điều đó thay cho Ù Lì”. Việc cậu làm được là để lại những dòng chữ trên tường, mong một ngày Ù Lì đọc."],
      ["Tìm được kho mới, vẫn đánh hơi", "Ở Kho Pho Mát M, Chậm Chạp có nhiều pho mát hơn bao giờ hết, nhưng ngày nào cậu vẫn kiểm tra kho và đi khám phá những khu mới. Cậu biết “nhận thức được những khả năng có thể xảy ra thì an toàn hơn là luôn tự mãn”. Dòng cuối trên bức tường lớn nhất của cậu: “Những kho Pho Mát không ngừng di chuyển.”"],
      ["Điều hay: một hình ảnh dễ nhớ", "Sách mỏng, đọc một buổi là xong, và hình ảnh miếng pho mát rất dễ nhớ. Lời giới thiệu kể về Charlie Jones, phát thanh viên của đài NBC, bực bội vì bị chuyển sang mảng thể thao anh không thích. Đọc truyện, anh nhận ra chỉ là “Pho Mát quen thuộc” của mình bị lấy đi, nên bắt tay học cái mới, rồi được giao một vị trí tốt hơn."],
      ["Câu hỏi trên bìa, sách không trả lời", "Đến đây là phần mình phản biện. Tựa sách hỏi “ai lấy”, nhưng truyện không trả lời: Pho Mát cứ tự vơi đi như thời tiết. Ngoài đời, pho mát không tự đi, mà thường có người quyết định dời nó. Vậy mà trong truyện, người hỏi câu ấy, Ù Lì, lại bị vẽ thành kẻ than vãn."],
      ["Thay đổi, nhưng phải cẩn thận", "Sách khen hai chú chuột vì chúng “không quen phân tích quá sâu vào một vấn đề”, thấy kho trống là lao đi. Nhưng không phải kho mới nào cũng tốt: có những miếng pho mát đặt sẵn trên bẫy. Thay đổi là cần, và cũng cần cẩn thận nhìn xem mình đang chạy tới đâu."],
      ["Hỏi về chính Mê Cung", "Năm 2011, Deepak Malhotra viết một cuốn đáp lời, *I Moved Your Cheese*, cho “những ai không chịu sống như chuột trong mê cung của người khác”. Trong đó, chuột không chỉ chạy theo pho mát mà còn hỏi: ai xây Mê Cung, ai đặt pho mát, và có lối ra không?"],
      ["Thời AI: hỏi Ai, AI trả lời", "Hôm nay, chữ “Ai” trên bìa còn đọc được là AI: vừa là “ai”, những người quyết định đứng sau, vừa là A.I., công cụ, và có thể là con đường tới kho pho mát mới. Nên cần cả hai: vẫn đánh hơi sớm và học công cụ mới như Đánh Hơi, nhưng cũng phải hỏi ai đang dời pho mát, và theo luật chơi nào."],
    ],
    captions: { "cover.jpg": "Bìa trước, bản tiếng Việt (First\u00a0News)" },
    labels: {
      fourTitle: "bốn phần trong mỗi chúng ta", names: ["Đánh Hơi", "Nhanh Nhẹn", "Ù Lì", "Chậm Chạp"],
      traits: ["thấy sớm", "làm ngay", "chống lại", "thích nghi"],
      cheeseIs: "Pho Mát: điều ta muốn có", mazeIs: "Mê Cung: nơi ta đi tìm",
      sign: "Pho Mát là\nHạnh phúc!", comfortL: "tí hon: treo giày lên", comfortR: "chuột: giày đeo sẵn",
      days: ["ngày 1", "ngày 2", "ngày 3", "ngày 4", "ngày 5"], shrinkSay: "Ai đã lấy\nPho Mát của tôi?", shrinkRun: "chuột:\nchạy đi ngay",
      holdKho: "Kho Pho Mát P", holdNote: "trống trơn, vẫn đứng chờ phép màu",
      fearThink: "Nếu không sợ,\nmình sẽ làm gì?", fearOld: "lối quen: trống rỗng", fearNew: "lối mới: chưa biết",
      picNote: "thấy rõ pho mát\ntrước khi tìm ra",
      letOld: "Ù Lì: “ăn không quen”", letNew: "Chậm Chạp: đi một mình",
      wallHead: "Những kho Pho Mát\nkhông ngừng di chuyển.", wallNote: "Kho Pho Mát M",
      shareBefore: "bị chuyển việc:\nbực bội", shareAfter: "học cái mới:\nđược giao việc tốt hơn", shareNote: "Charlie Jones, phát thanh viên đài NBC",
      whoBook: "sách: pho mát tự vơi", whoReal: "thực tế: có người dời", whoQ: "ai?",
      trapReal: "kho mới thật", trapBait: "pho mát trên bẫy", trapNote: "nhìn kỹ trước khi cắn",
      outIn: "trong Mê Cung:\nchạy theo pho mát", outOut: "ra ngoài nhìn:\nai xây Mê Cung?",
      askQ: "Ai lấy miếng\npho mát của tôi?", askA: "A.I.", askNew: "kho mới?", askNote: "AI lấy pho mát, AI cũng chỉ đường",
    },
  },
};
