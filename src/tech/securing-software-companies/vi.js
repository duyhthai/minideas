// Securing a software company: the idea and the words inside its drawings.
export default {
  ideas: {
    "securing-software-companies": { title: "Khi hacker có AI, bạn còn bao lâu để vá lỗ hổng?", gist: "AI giúp hacker tìm và khai thác lỗ hổng nhanh hơn bao giờ hết. Vài thói quen giúp đội phần mềm khóa những cánh cửa còn để ngỏ trước khi hacker tìm tới.", panels: [
      ["Hacker cũng có AI", "Một thư viện phổ biến vừa công bố lỗ hổng. Trước đây, hacker cần thời gian để hiểu lỗi và viết code khai thác, nên đội phần mềm thường còn vài ngày, có khi vài tuần, để vá. Giờ AI làm phần đó rất nhanh, rồi quét cả internet tìm những server còn dính lỗi. Phòng thủ cũng phải nhanh hơn, và tự động hơn."],
      ["Hacker vào bằng đường nào", "Dù có AI, hacker vẫn đi qua vài bước quen thuộc. Tìm một cửa hở, như server test cũ ai cũng quên. Lọt vào qua lỗ hổng chưa vá, hoặc mật khẩu hay key bị lộ. Từ đó đi tiếp sang production, rồi lấy dữ liệu khách hàng hoặc mã hóa nó để đòi tiền chuộc (ransomware). Mỗi thẻ sau cắt một mắt xích."],
      ["Tìm: biết mình đang chạy gì", "Không ai vá được server mà chính mình đã quên. Hãy lập danh sách mọi thứ công ty đang chạy: tài khoản cloud, tên miền, servers, và cả các thư viện trong sản phẩm (danh sách thư viện này gọi là SBOM). Rồi quét lỗ hổng liên tục, nhìn từ ngoài vào như hacker: server test cũ kia vẫn truy cập được từ internet."],
      ["Vá: cửa nào ra internet, vá trước", "Không đội nào vá hết mọi thứ trong một ngày. Hãy xếp thứ tự ưu tiên theo hai câu hỏi: hệ thống đó có truy cập được từ internet không, và lỗ hổng đã bị khai thác thật chưa (có danh sách công khai để tra). VPN dính lỗi đang bị khai thác: vá ngay. Máy build nội bộ có điểm nghiêm trọng (CVSS) 9,8 nhưng chưa ai khai thác: vá sau."],
      ["Mật khẩu thôi chưa đủ", "Mật khẩu lộ ra theo đủ đường: dùng lại ở trang khác, rò rỉ trong một vụ hack, bị lừa nhập vào trang giả. Ai cầm được tài khoản repo hay cloud của một dev là cầm chìa khóa production. Vì vậy hãy bắt buộc xác thực nhiều lớp (MFA): đăng nhập phải qua thêm một bước trên thiết bị của chính mình. Áp dụng cho mọi người, admin trước tiên."],
      ["Passkey: trang giả không lấy được gì", "Mã OTP vẫn có thể bị lừa lấy mất: trang giả githuh.com hỏi mã, dev gõ vào, hacker dùng ngay mã đó trên trang thật. Passkey (theo chuẩn FIDO2) không có gì để gõ. Nó gắn với tên miền của trang thật, nên trang giả có hỏi cũng không nhận được gì. Hãy bắt đầu với repo, cloud và tài khoản admin."],
      ["Secret không nằm trong code", "Một API key lỡ commit vào repo vẫn nằm trong lịch sử git, kể cả khi commit sau đã xóa nó, và bots quét các repo public liên tục để nhặt những key như vậy. Hãy cất secret trong một kho riêng (secrets manager) để code đọc lúc chạy, quét secret ở mỗi commit, đổi key định kỳ, và đổi ngay khi nghi bị lộ."],
      ["Mỗi quyền chỉ mở đúng cửa cần mở", "Cho mỗi người, mỗi token đúng quyền cần dùng, không hơn: dev đọc được log production nhưng không ghi vào database, token của CI chỉ deploy được một dịch vụ. Đó là quyền tối thiểu (least privilege). Mạng cũng chia thành từng vùng: staging không nối được sang production. Hacker có lọt vào server test cũ thì cũng kẹt lại ở đó."],
      ["Đưa bảo mật vào pipeline", "Việc kiểm tra bằng tay sớm muộn cũng bị bỏ qua. Hãy để pipeline CI/CD, chuỗi bước tự chạy mỗi khi có pull request, kiểm tra luôn bảo mật: thư viện có lỗ hổng đã biết không, có secret nào lọt vào code không, có lỗi quen thuộc như SQL injection không. Không qua thì không merge, và không ai phải nhớ."],
      ["Phản ứng không chờ người", "3 giờ sáng, token của CI bỗng được dùng từ một nước lạ và tải hàng loạt dữ liệu. Hacker có AI không ngủ, nên phản ứng đầu tiên cũng phải là của máy: hệ thống tự thu hồi token, cách ly server, rồi mới gọi người trực. Mỗi phản ứng tự động như vậy cần được viết sẵn và chạy thử trước."],
      ["Chuẩn bị cho ngày xấu nhất", "Không lớp phòng thủ nào kín tuyệt đối. Hãy viết sẵn kế hoạch ứng phó: ai quyết định, ai cách ly, báo khách hàng thế nào. Sao lưu database và repo ra nơi tách khỏi mạng (offline), để ransomware không mã hóa được cả bản sao lưu. Và thử khôi phục định kỳ: bản sao lưu chưa từng khôi phục thử thì coi như chưa có."],
    ] },
  },

  art: {
    sec: {
      hacker: "hacker", internet: "internet", company: "công ty", laptop: "laptop dev", staging: "staging", data: "dữ liệu", oldServer: "server\ntest cũ", backup: "sao lưu",
      chainCap: "1 tìm cửa hở · 2 lọt vào · 3 đi tiếp · 4 lấy dữ liệu",
      forgot: "không ai nhớ", outside: "nhìn từ\nngoài vào", findCap: "thứ không có trong danh sách thì không ai vá",
      stuck: "kẹt ở đây", limitCap: "staging không nối được sang production",
      encrypted: "bị mã hóa", restored: "đã thử khôi phục", backupCap: "bản sao lưu offline: ransomware không với tới",
      byHand: "hacker làm tay", withAI: "hacker có AI", announced: "công bố lỗ hổng", patched: "vá xong", closed: "cửa đã khóa", exploited: "bị khai thác", clockCap: "Với AI, bạn còn ít thời gian hơn để vá",
      exploitedQ: "đã bị khai thác?", internetQ: "truy cập được từ internet?", yes: "có", no: "không", already: "rồi", notYet: "chưa", now: "vá ngay", soon: "vá sớm", later: "vá sau", build: "máy build\nnội bộ", cvss: "CVSS 9,8",
      signIn: "đăng nhập", password: "mật khẩu", step2: "bước 2:\nxác nhận", blocked: "bị chặn", isItYou: "bạn đang\nđăng nhập?", mfaCap: "có mật khẩu vẫn chưa vào được",
      otpSide: "mã OTP", pkSide: "passkey", realSite: "trang thật", otpCap: "mã bị dùng lại\ntrên trang thật", noAnswer: "không trả lời", pkCap: "chỉ trả lời\nđúng tên miền",
      inCode: "trong code", inVault: "trong kho secret", delKey: "xóa key", addConfig: "thêm config", stillThere: "key vẫn còn\ntrong lịch sử", rotate: "đổi key định kỳ",
      libs: "thư viện lỗi", secrets: "secret lộ", bugs: "lỗi code", blockedKey: "chặn:\nlộ key", pipeCap: "không qua thì không merge",
      alert: "token CI\ndùng từ nơi lạ", auto: "tự động", revoke: "thu hồi token", isolate: "cách ly server", page: "gọi người trực", respondCap: "máy phản ứng trước, người xem xét sau",
    },
  },
};
