# Tra cứu mã và chuỗi phát hành

Đối chiếu `main@637f2b8` (SDK `1.0.0-rc55`, lõi `0.0.1-rc48`) ngày 18/12/2026. Tài liệu ghi những điều không đọc ra ngay từ cây thư mục: luồng bắt đầu và kết thúc ở đâu, repo nào sở hữu phần nào, cách kiểm một thay đổi. Luồng request/event chi tiết và bảng `MessageType` nằm ở [system-architecture.md](system-architecture.md).

## Ba lớp và chủ sở hữu

| Lớp | Nằm ở | Sở hữu |
| --- | --- | --- |
| TypeScript | `src/` | Method có kiểu (đăng nhập, tin nhắn, hội thoại, bạn bè, nhóm, tệp), bộ phát event, lỗi có `errCode` và `operationID` để tra log backend |
| Bridge native | `android/`, `ios/` | Đổi tham số thành JSON, gọi hàm Go do gomobile sinh, đổi callback thành Promise và đẩy event lên JavaScript; gửi tin và tải tệp có thêm event tiến độ |
| Lõi Go | `droppii/openimsdk-core` (không nằm trong repo này) | Kết nối WebSocket, đồng bộ dữ liệu, lưu tin nhắn cục bộ bằng SQLite; panic được bắt ở các hàm export và trả lỗi về callback |

Giao diện chat, điều hướng, push và cấu hình môi trường không thuộc repo này: giao diện ở `droppii/chat-mobile`, phần còn lại ở app chủ.

## Báo lỗi lõi

Lỗi phát sinh ở lõi Go được bridge báo lên Bugsnag của app chủ qua `android/.../crash/` và `ios/OpenIMCoreCrashReporter.*`, ở mức lỗi đã xử lý kèm vết Go, để phiên đang chạy không bị tính là crash. Bridge chỉ báo khi app đã cài và khởi động Bugsnag; SDK không có tài khoản giám sát riêng. `onConnectFailed` với `errCode` `10451` (gateway từ chối vùng) gửi một event Bugsnag mức `warning` cho mỗi tiến trình app.

<a id="chuoi-phat-hanh"></a>

## Chuỗi phát hành

`droppii/openimsdk-core` (thẻ `0.0.1-rcN`) → `make android` / `make ios` bằng gomobile → `native-libs/` trong repo này → Git tag `v1.0.0-rcN` → `droppii/chat-mobile` pin tag trong `package.json` và publish npm `@droppii-org/chat-mobile` → Biz Mobile và Customer Mobile nâng `chat-mobile` và ra bản native.

- Quy trình đồng bộ do skill [`release-openim-sdk`](../.claude/skills/release-openim-sdk/skill.md) thực hiện: checkout thẻ lõi ở bản clone `openimsdk-core` đặt cạnh repo này, build `.aar` và `.xcframework`, chép vào `native-libs/`, ghi `.last-core-tag`, diff mã Go giữa hai thẻ để cập nhật bridge Java, Objective-C và kiểu TypeScript, rồi thêm mục vào [project-changelog.md](project-changelog.md).
- Changelog ghi thẻ lõi tương ứng với từng bản SDK; đây là bảng tương thích SDK – lõi duy nhất hiện có. Chưa có bảng tương thích lõi – SDK – `chat-mobile` – app.
- Tag mới nhất là `v1.0.0-rc55`; GitHub release mới nhất là `v1.0.0-rc53`, nên không dùng danh sách release để biết bản hiện hành.
- Gói không có trên npm (`npm view @droppii/openim-rn-client-sdk` trả 404). Bên cài `chat-mobile` cần quyền đọc repo này vì phụ thuộc đi qua `git+ssh`.
- Thay đổi ở đây luôn kéo theo bản native của app; không đi được bằng CodePush.

## Kiểm một thay đổi

Repo không có test tự động cho lớp TypeScript và không có CI kiểm bridge. Một thay đổi được kiểm bằng `yarn typecheck`, `yarn lint`, build app `example/` trên hai nền tảng, rồi kiểm trong `chat-mobile` (app `exampleLegacy` của repo đó chạy React Native 0.81.5 với Old Architecture, khớp hai app tiêu thụ; `example/` ở đây chạy React Native 0.72). Luồng log mạng của SDK chỉ bật ở bản debug.

## Giới hạn hiện tại

Danh sách listener chưa nối, callback tiến độ chưa chuyển lên JavaScript và mã lặp ở iOS được giữ ở [system-architecture.md, mục Known Limitations](system-architecture.md#known-limitations--technical-debt). Bổ sung đã đối chiếu:

- Signaling (gọi thoại/video) chưa được nối ở cả hai nền tảng: `OnSignalingListener.java` bị comment toàn bộ, iOS không đăng ký listener này.
- README chưa ghi upstream (`openimsdk/open-im-sdk-reactnative`), điểm rẽ nhánh hay chính sách đồng bộ với upstream.
- [deployment-guide.md](deployment-guide.md) còn ghi bước `npm publish` trong phần Release Pipeline; bước này không được thực hiện.
