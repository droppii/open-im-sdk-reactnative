# open-im-sdk-reactnative

Cầu nối React Native tới lõi Go của OpenIM, phát hành dưới tên `@droppii/openim-rn-client-sdk`. Repo không có giao diện: nó bọc thư viện native (`.aar`, `.xcframework`) build từ `droppii/openimsdk-core` bằng gomobile, đổi callback của Go thành Promise và event cho JavaScript. Consumer trực tiếp là `droppii/chat-mobile` (chat người–người trong Biz Mobile và Customer Mobile).

## Lệnh

Yarn 1 (`packageManager: yarn@1.22.15`), Node >= 16. Chạy từ gốc repo.

| Việc | Lệnh |
| --- | --- |
| Cài dependency (gốc + example + pods) | `yarn bootstrap` |
| Cài không kèm pods | `yarn install --frozen-lockfile && yarn install --cwd example --frozen-lockfile` |
| Type-check | `yarn typecheck` |
| Lint | `yarn lint` |
| Unit test | `yarn test` (Jest 29, preset `react-native`; test đặt ở `__tests__/` cạnh mã, như `src/errors/__tests__/`) |
| Build gói JS (`lib/`) | `yarn prepack` (`bob build`) |
| Build app example Android (debug, arm64) | `yarn build:android` |
| Build app example iOS (simulator) | `yarn build:ios` |
| Chạy app example | `yarn example android` / `yarn example ios` |

Lệnh build và test mà Ainery dùng để kiểm nằm ở `.engineering/workspace.json` (cài dependency rồi `yarn typecheck`; cài dependency rồi `yarn test --ci`). Repo không có workflow CI chạy trên pull request; `lefthook` chạy `tsc --noEmit` trước commit và commitlint cho commit message.

## Layout

| Đường dẫn | Nội dung |
| --- | --- |
| `src/sdk.ts`, `src/OpenIMSDK.native.ts` | Lớp `OpenIMSDK` và khai báo native module: mỗi method của lõi Go có một wrapper ở đây |
| `src/types/`, `src/constants/OpenIMEvents.ts` | Kiểu entity/params/event và enum `MessageType`, phải khớp struct và hằng của lõi Go |
| `src/errors/`, `src/emitter.ts` | Lỗi có `errCode` và `operationID`; bộ phát event |
| `android/src/main/java/com/openimsdkrn/` | Bridge Java: `OpenImSdkRnModule.java`, `listener/`, `crash/` (báo lỗi lõi qua Bugsnag) |
| `ios/` | Bridge Objective-C: `OpenImSdkRn.m`, các callback proxy, `OpenIMCoreCrashReporter` |
| `native-libs/` | Artifact nhị phân build từ lõi Go: `android/open_im_sdk.aar`, `ios/OpenIMCore.xcframework` |
| `.last-core-tag` | Thẻ `openimsdk-core` mà `native-libs/` đang được build từ đó |
| `example/` | App thử (React Native 0.72), link thẳng tới `src/` |
| `website/` | Trang tài liệu Docusaurus, deploy bằng workflow `deploy-docs` |
| `docs/` | Tài liệu kiến trúc, API, quy ước bridge, changelog |

## Quy ước và bẫy

- Một thay đổi API luôn đi qua ba lớp cùng lúc: Java (`@ReactMethod`), Objective-C (`RCT_EXPORT_METHOD`) và TypeScript (`OpenIMSDK.native.ts` + `sdk.ts` + kiểu). Thiếu một lớp thì chỉ lỗi lúc chạy trên nền tảng đó. Mẫu từng bước: [docs/code-standards.md](docs/code-standards.md).
- `native-libs/` là artifact, không build từ mã trong repo này. Không sửa tay; muốn đổi hành vi lõi thì sửa ở `droppii/openimsdk-core`, gắn thẻ lõi, rồi đồng bộ sang đây theo [docs/code-navigation.md](docs/code-navigation.md#chuoi-phat-hanh).
- `.last-core-tag` là file được track và phải commit cùng bản phát hành; lần đồng bộ sau diff lõi từ thẻ này.
- Consumer cài gói bằng Git tag (`git+ssh://…/open-im-sdk-reactnative.git#v1.0.0-rcN`), không qua npm: gói không có trên npm dù `release-it` trong `package.json` bật `npm.publish` và README ghi `npm install`. `files` trong `package.json` cũng không chứa `native-libs/`, nên một bản npm sẽ thiếu thư viện native.
- Mỗi lần đồng bộ lõi thêm khoảng 117 MB nhị phân vào lịch sử Git; clone nông (`--depth`) khi chỉ cần đọc mã.
- Bugsnag là phụ thuộc tùy chọn (`compileOnly` ở Android): bridge chỉ báo lỗi lõi khi app chủ đã cài và khởi động Bugsnag.
- `MessageType` trong `src/types/enum.ts` phải được rà đủ với hằng `contentType` của lõi ở mỗi lần đồng bộ, không chỉ theo diff.

## Vùng không tự ý sửa và cách kiểm trước khi merge

- `native-libs/`, `.last-core-tag`: chỉ đổi trong một lần đồng bộ lõi.
- `package.json` `version` và Git tag `v<version>`: chỉ đổi khi phát hành; `chat-mobile` pin theo tag này.
- Kiểm trước khi merge: `yarn typecheck`, `yarn test`, `yarn lint`; thay đổi bridge thì build app example trên cả Android và iOS (`yarn build:android`, `yarn build:ios`) và thử method/event trên thiết bị hoặc simulator. Ghi lệnh đã chạy và kết quả vào pull request; repo không có CI làm thay.

## Delivery

Trunk là `main`. Repo là thư viện, không có môi trường staging/beta riêng: một bản phát hành là commit trên `main` có `version` mới trong `package.json`, mục mới trong [docs/project-changelog.md](docs/project-changelog.md) và Git tag `v<version>`. Thay đổi tới người dùng khi `chat-mobile` nâng tag, phát hành npm, rồi app nâng `chat-mobile` và ra bản native theo release train của app.

## Standards

Handbook là nguồn của mọi quy tắc; file này không nhắc lại quy tắc.

- [mobile-release](https://github.com/droppii/engineering-knowledge/blob/main/handbook/standards/rules/mobile-release.md)
- [dependencies](https://github.com/droppii/engineering-knowledge/blob/main/handbook/standards/rules/dependencies.md)
- [coding](https://github.com/droppii/engineering-knowledge/blob/main/handbook/standards/rules/coding.md)
- [testing](https://github.com/droppii/engineering-knowledge/blob/main/handbook/standards/rules/testing.md)
- [observability](https://github.com/droppii/engineering-knowledge/blob/main/handbook/standards/rules/observability.md)
- [documentation](https://github.com/droppii/engineering-knowledge/blob/main/handbook/standards/rules/documentation.md)

## Tài liệu sâu hơn

- [docs/code-navigation.md](docs/code-navigation.md): chuỗi phát hành lõi → SDK → `chat-mobile` → app, ai sở hữu gì, cách kiểm một thay đổi
- [docs/system-architecture.md](docs/system-architecture.md): luồng request/event qua bridge, bảng `MessageType`, giới hạn hiện tại
- [docs/codebase-summary.md](docs/codebase-summary.md): danh mục API công khai
- [docs/code-standards.md](docs/code-standards.md): mẫu thêm method/event ở ba lớp
- [docs/deployment-guide.md](docs/deployment-guide.md): tích hợp vào app
- [docs/project-changelog.md](docs/project-changelog.md): thẻ lõi tương ứng từng bản SDK
