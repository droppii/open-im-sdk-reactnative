# Project Changelog

All notable changes to `open-im-sdk-reactnative` are documented here.

Format: `v<SDK_VERSION>` — `openimsdk-core <CORE_TAG>` — `<DATE>`

---

## v1.0.0-rc58 — openimsdk-core 0.0.1-rc51 — 2026-12-29

**No new API. Bridge unchanged.**

### Changed
- Core (Android): API calls, uploads and the chat WebSocket now also trust the Let's Encrypt roots ISRG Root X1 and X2, which Android 7.0 does not ship. Before, every request there failed certificate verification and the app could not load the logged-in user. No API change (openimsdk-core PR #134)
- `MessageType` full audit against core `0.0.1-rc51`: no content type missing (constants unchanged since `0.0.1-rc50`)

---

## v1.0.0-rc57 — openimsdk-core 0.0.1-rc50 — 2026-12-27

**No new API. Bridge unchanged.**

### Changed
- Core: each connection sends its core release tag as sdkVersion, so the server log shows which core build each client runs. No API change (openimsdk-core PR #133)
- `MessageType` full audit against core `0.0.1-rc50`: no content type missing

---

## v1.0.0-rc56 — openimsdk-core 0.0.1-rc49 — 2026-12-25

**New API. Bridge updated.**

### Added
- `getClientMsgIDsBySeqs({ conversationID, seqs })` → `GetClientMsgIDsBySeqsResult` (`{ clientMsgIDs: Record<string, string> }`) — clientMsgID of the messages at the given seqs (key: seq as a decimal string; a seq without a message is absent). Local messages answer first, the rest come from the server. Rejects with `OpenIMApiError` code `10002` when `conversationID` is empty, `seqs` is empty or a seq is not a positive integer; duplicate seqs are ignored
- Types `GetClientMsgIDsBySeqsParams` (`{ conversationID: string; seqs: number[] }`) and `GetClientMsgIDsBySeqsResult`

### Changed
- Core: messages pulled by seq (`GetSeqMessage`, e.g. latest message and unread gap when opening the conversation list) are requested in batches of at most 200 seqs, 4 batches at a time; a conversation is never split across batches and one with more than 200 seqs gets its own batch. Accounts with many unread messages no longer hit the server's 4 MB response limit. No API change (openimsdk-core PR #132)
- Core: support conversations (`sg_bot_` prefix) load history from the conversation's newest message on the server, also for a member who left (openimsdk-core PR #131)
- `MessageType` full audit against core `0.0.1-rc49`: no content type missing. Values left by the audit are protocol opcodes, sync states, `*Begin`/`*End` range markers, size/duration limits, commented-out constants, and the legacy `Common`/`GroupMsg`/`SignalMsg`/`CustomNotification` (200–203) that no code in the core sends or handles

---

## v1.0.0-rc55 — openimsdk-core 0.0.1-rc48 — 2026-12-11

**No new API. Bridge unchanged.**

### Changed
- Core: when the gateway refuses chat to the client's region (HTTP 451, errCode `10451`, `RegionNotSupportedError`), core stops reconnecting, calls `OnConnectFailed(10451, errMsg)` once and logs out. JS still receives `OpenIMEvent.OnConnectFailed` with `{ errCode: 10451, errMsg }`; no new TS constant
- Native (Android, iOS): `onConnectFailed` with errCode `10451` sends one handled Bugsnag event (severity `warning`, error class `OpenIMRegionNotSupported`, metadata `openim_core.errCode` / `errMsg`) per app process, through the existing core crash reporter. Apps without Bugsnag, or before Bugsnag starts, only log it and the next `10451` tries again. Other error codes are not reported
- `MessageType` full audit: no content type missing

---

## v1.0.0-rc54 — openimsdk-core 0.0.1-rc47 — 2026-12-01

**New API. Bridge updated.**

### Added
- `toggleMessageReaction({ conversationID, clientMsgID, emoji })` → `MessageReactions` — add/remove the current user's emoji reaction on a message (works for messages not stored locally: core loads them from the server by seq)
- `getMessagesReactions({ conversationID, clientMsgIDs })` → `GetMessagesReactionsResult` (`{ items: MessageReactions[] }`) — reactions of several messages
- `OpenIMEvent.OnRecvMessageReactionChanged` → `{ clientMsgID, reactions: MessageReaction[] }` — same payload as the web SDK
- `OpenIMEvent.OnRecvTeamSessionMessage` → `detail` JSON string — online-only team session message for team members not in the group (CustomBusinessListener)
- Types `ReactionUser`, `MessageReaction`, `MessageReactions`, `GetMessagesReactionsResult`, `ToggleMessageReactionParams`, `GetMessagesReactionsParams`
- `MessageType.TeamSessionMessage = 2002`, `MessageType.ReactionNotification = 2105`

### Changed
- `GetAdvancedHistoryMsgParams.skipPinnedInfo?: boolean` — skip the pinned-info server call when only the latest message is needed
- Core internal: fewer duplicate API calls when opening a thread / incremental sync (pinned msgs, users, groups) [FIX-37, FIX-48]; group member role refresh after reload [DROPPII-31669]; reaction no longer fails 1004 for messages missing locally [FIX-25]

---

## v1.0.0-rc53 — openimsdk-core 0.0.1-rc46 — 2026-11-21

**New API. Bridge updated.**

### Added
- `editMessage({ conversationID, clientMsgID, content })` → `MessageItem` — edit a sent message
- `OpenIMEvent.OnRecvMessageEdited` — fired when a message is edited by any participant
- `MessageItem.isEdited?: boolean`, `MessageItem.editTime?: number` — edit state on message
- `AttachedInfoElem.editTime?: number` — edit timestamp in attached info
- `MessageType.EditMsg = 2104` — notification content type for edit events

---

## v1.0.0-rc50 — openimsdk-core 0.0.1-rc42 — 2026-10-15

**New API. Bridge updated. Fixes three methods that threw at runtime.**

### Added

- `OpenIMEvent.OnNetworkLog` → `logJSON: string` (`NetworkLogEntry`) — debug-only stream of the core's HTTP (`POST`), WS (`WS`), server push (`PUSH`) and heartbeat (`PING`) traffic, for Reactotron
- `InitOptions.networkLogEnabled` — enables the stream at `initSDK`; pass `__DEV__`. The listener is only registered in debug (iOS) / debuggable (Android) app builds
- `getUserStatus(userIDList)` → `UserOnlineState[]`
- `getSdkVersion()` → `string`
- `getAtAllTag()` → `string`
- `searchConversation(keyword)` → `ConversationItem[]`
- `createAdvancedTextMessage(AdvancedMsgParams)` / `createAdvancedQuoteMessage(AdvancedQuoteMsgParams)` → `MessageItem`
- `markMessagesAsReadByMsgID(MarkMsgsAsReadParams)` (Android bridge added; iOS already existed)
- `hideAllConversations()`
- `ConversationItem.pinTime` — pin timestamp (core rc41: pin thread)

### Changed

- `networkStatusChanged()` now calls the native `networkStatusChange` — it previously rejected on every call, so the core was never told about network changes
- `hideAllConversation()` → deprecated alias of `hideAllConversations()` (it previously called a non-existent native method)
- `updateFriends()` now bridged on iOS and Android (`@ReactMethod` was missing on Android, iOS had no method)
- `UpdateFriendsParams.remark` / `ex` typed `string` (were `boolean`)

## v1.0.0-rc50-crash.2 — openimsdk-core 0.0.1-rc43 — 2026-10-19

**Internal fixes only. No bridge API changes.**

- `exportGuard` panic protection on all exported Go functions — panics now deliver `OnError` to callback instead of crashing the app
- Crash trail logging for auth errors, message history load failures, and search operations
- Conversation sort fix: pinned conversations now ordered by `PinTime` (newest pin first) via `conversationComesFirst`
- `PinTime` synced from server on conversation update (was missing in sync path)

---

## v1.0.0-rc49 — openimsdk-core HEAD (post-rc40) — 2026-10-15

**New `pinTime` field on ConversationItem. Bridge fixes for OnRecvCustomBusinessMessage.**

### Changed

- `ConversationItem.pinTime` (`number?`) — timestamp khi conversation được pin, dùng để sort pinned conversations theo thứ tự pin

### Fixed

- iOS: `OpenImSdkRn.h` missing `Open_im_sdk_callbackOnCustomBusinessListener` protocol conformance — `onRecvCustomBusinessMessage` event không được deliver
- Android/iOS: `setCustomBusinessListener` chưa được đăng ký trong `initSDK`
- Android: `SetCustomBusinessListener` crash khi payload là plain string (không phải JSON object)

---

## v1.0.0-rc49 — openimsdk-core 0.0.1-rc40 — 2026-10-07

**Internal fixes only. No bridge API changes.**

- `GetFirstUnreadMessage` idle timeout now configurable from server (`unreadIndicatorIdleSeconds`) instead of hardcoded 5 days

---

## v1.0.0-rc45 — openimsdk-core 0.0.1-rc38 — 2026-10-05

**Internal fixes only. No bridge API changes.**

- Extension type check made case-insensitive; added `"custom_message_event"` allowed extension
- Removed `filterBotGroupNotificationMsgs` (no longer needed)
- Fixed context propagation in `SetMessageLocalEx`
- Improved unjoined group conversation handling in message history pull

---

## v1.0.0-rc44 — openimsdk-core 0.0.1-rc37 — 2026-10-02

**Internal fixes only. No bridge API changes.**

---

## v1.0.0-rc43 — openimsdk-core 0.0.1-rc36 — 2026-09-30

**Internal fixes only. No bridge API changes.**

- `GetFirstUnreadMessage` now skips messages before user joined a group (minSeq filtering)
- `markConversationMessageAsRead` auto-syncs `hasReadSeq` when `unreadCount == 0` but cursor is behind

---

## v1.0.0-rc42 — openimsdk-core 0.0.1-rc35 — 2026-09-30

**New API. Bridge updated.**

### Added

- `getFirstUnreadMessage(conversationID)` → `GetFirstUnreadMessageResult` — returns the first unread message in a conversation for showing an unread indicator
- `ConversationItem.lastOpenTime?: number` — timestamp of when the conversation was last opened (used by the unread indicator)
- `GetFirstUnreadMessageResult` type in `src/types/entity.ts`

---

## v1.0.0-rc41 — 2026-09-22

No core sync. Internal SDK maintenance.

---

## v1.0.0-rc40 — openimsdk-core 0.0.1-rc32 — 2026-09-17

Internal fixes. No bridge API changes.

---

## v1.0.0-rc39 — 2026-09-08

Internal SDK maintenance.

---

## v1.0.0-rc38 — openimsdk-core 0.0.1-rc29 — 2026-09-03

Internal fixes. No bridge API changes.

---

## v1.0.0-rc37 — openimsdk-core 0.0.1-rc28 — 2026-09-03

Internal fixes. No bridge API changes.

---

## v1.0.0-rc35 — openimsdk-core 0.0.1-rc26 — 2026-08-28

Internal fixes. No bridge API changes.

---

## v1.0.0-rc31 — 2026-08-21

Internal SDK maintenance.

---

## v1.0.0-rc30 — openimsdk-core 0.0.1-rc23 — 2026-08-21

Internal fixes. No bridge API changes.

---

## v1.0.0-rc18 and earlier

Initial release series. Core bridge implementation.
