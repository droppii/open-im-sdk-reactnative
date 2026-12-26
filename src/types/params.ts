import type {
  MessageEntity,
  AtUsersInfoItem,
  GroupItem,
  MessageItem,
  OfflinePush,
  PicBaseInfo,
  SelfUserInfo,
} from './entity';
import type {
  GroupAtType,
  GroupJoinSource,
  GroupMemberFilter,
  GroupMemberRole,
  LogLevel,
  MessageReceiveOptType,
  MessageType,
  SessionType,
  ViewType,
} from './enum';

export type InitOptions = {
  apiAddr: string;
  wsAddr: string;
  dataDir: string;
  logFilePath: string;
  logLevel: LogLevel;
  isLogStandardOutput: boolean;
  /**
   * Debug only: emit OpenIMEvent.OnNetworkLog for every HTTP/WS request the
   * native core makes. Pass `__DEV__`. The bridge only registers the listener
   * in debug (iOS) / debuggable (Android) app builds, so release apps never
   * receive it either way.
   */
  networkLogEnabled?: boolean;
};

export type LoginParams = {
  userID: string;
  token: string;
};

export type OffsetParams = {
  offset: number;
  count: number;
};

export type SetSelfInfoParams = Partial<SelfUserInfo>;

export type GetUserInfoWithCacheParams = {
  userIDList: string[];
  groupID?: string;
};

export type SplitConversationParams = {
  offset: number;
  count: number;
};
export type SplitConversationAppParams = {
  offset: number;
  count: number;
  applicationType: string;
  chatCategory?: string;
};

export type GetOneConversationParams = {
  sourceID: string;
  sessionType: SessionType;
};

export type SetConversationParams = {
  conversationID: string;
  recvMsgOpt?: MessageReceiveOptType;
  groupAtType?: GroupAtType;
  burnDuration?: number;
  msgDestructTime?: number;
  isPinned?: boolean;
  isPrivateChat?: boolean;
  isMsgDestruct?: boolean;
  ex?: string;
};

export type SetConversationDraftParams = {
  conversationID: string;
  draftText: string;
};

export type PinConversationParams = {
  conversationID: string;
  isPinned: boolean;
};

export type SetConversationRecvOptParams = {
  conversationID: string;
  opt: MessageReceiveOptType;
};

export type SetConversationPrivateParams = {
  conversationID: string;
  isPrivate: boolean;
};

export type SetBurnDurationParams = {
  conversationID: string;
  burnDuration: number;
};

export declare type GetSpecifiedFriendsParams = {
  userIDList: string[];
  filterBlack?: boolean;
};

// Omit a field to leave it unchanged; pass a value (including '') to set it.
export type UpdateFriendsParams = {
  friendUserIDs: string[];
  isPinned?: boolean;
  remark?: string;
  ex?: string;
};

export type AccessFriendParams = {
  toUserID: string;
  handleMsg: string;
};

export type AddBlackParams = {
  toUserID: string;
  ex?: string;
};

export type AddFriendParams = {
  toUserID: string;
  reqMsg: string;
};

export type GetFriendApplicationListAsRecipientParams = {
  handleResults: number[];
  offset: number;
  count: number;
}

export type GetSelfApplicationUnhandledCountParams = {
  time: number;
}

export type GetFriendApplicationListAsApplicantParams = {
  offset: number;
  count: number;
}

export type SearchFriendParams = {
  keywordList: string[];
  isSearchUserID: boolean;
  isSearchNickname: boolean;
  isSearchRemark: boolean;
};

export type RemarkFriendParams = {
  friendUserIDs: string;
  remark: string;
};

export type CreateGroupParams = {
  memberUserIDs: string[];
  groupInfo: Partial<GroupItem>;
  adminUserIDs?: string[];
  ownerUserID?: string;
};

export type JoinGroupParams = {
  groupID: string;
  reqMsg: string;
  joinSource: GroupJoinSource;
  ex?: string;
};

export type OperateGroupParams = {
  groupID: string;
  reason: string;
  userIDList: string[];
};

export type SearchGroupParams = {
  keywordList: string[];
  isSearchGroupID: boolean;
  isSearchGroupName: boolean;
};

export type SetGroupInfoParams = Partial<GroupItem> & { groupID: string };

export type GetGroupApplicationListAsRecipientParams = {
  groupIDs: string[];
  handleResults: number[];
  offset: number;
  count: number;
}

export type GetGroupApplicationListAsApplicantParams = {
  groupIDs: string[];
  handleResults: number[];
  offset: number;
  count: number;
};

export type AccessGroupParams = {
  groupID: string;
  fromUserID: string;
  handleMsg: string;
};

export declare type GetGroupMemberParams = {
  groupID: string;
  filter: GroupMemberFilter;
  offset: number;
  count: number;
};

export type GetGroupMembersInfoParams = {
  groupID: string;
  userIDList: string[];
};

export type SearchGroupMemberParams = {
  groupID: string;
  keywordList: string[];
  isSearchUserID: boolean;
  isSearchMemberNickname: boolean;
  offset: number;
  count: number;
};

export type UpdateMemberInfoParams = {
  groupID: string;
  userID: string;
  nickname?: string;
  faceURL?: string;
  roleLevel?: GroupMemberRole;
  ex?: string;
};

export type SetGroupRolePermissionsParams = {
  groupID: string;
  enablePermissions: string[];
  disablePermissions: string[];
};

export type GetGroupMemberByTimeParams = {
  groupID: string;
  filterUserIDList: string[];
  offset: number;
  count: number;
  joinTimeBegin: number;
  joinTimeEnd: number;
};

export type ChangeGroupMemberMuteParams = {
  groupID: string;
  userID: string;
  mutedSeconds: number;
};

export type ChangeGroupMuteParams = {
  groupID: string;
  isMute: boolean;
};

export type TransferGroupParams = {
  groupID: string;
  newOwnerUserID: string;
};

export type SoundMsgByPathParams = {
  soundPath: string;
  duration: number;
};

export type VideoMsgByPathParams = {
  videoPath: string;
  videoType: string;
  duration: number;
  snapshotPath: string;
};

export type FileMsgByPathParams = {
  filePath: string;
  fileName: string;
};

export type AtMsgParams = {
  text: string;
  atUserIDList: string[];
  atUsersInfo?: AtUsersInfoItem[];
  message?: MessageItem;
  urls?: string[];
};

export type ImageMsgParams = {
  sourcePicture: PicBaseInfo;
  bigPicture: PicBaseInfo;
  snapshotPicture: PicBaseInfo;
  sourcePath: string;
};

export type SoundMsgParams = {
  uuid: string;
  soundPath: string;
  sourceUrl: string;
  dataSize: number;
  duration: number;
  soundType?: string;
};

export type VideoMsgParams = {
  videoPath: string;
  duration: number;
  videoType: string;
  snapshotPath: string;
  videoUUID: string;
  videoUrl: string;
  videoSize: number;
  snapshotUUID: string;
  snapshotSize: number;
  snapshotUrl: string;
  snapshotWidth: number;
  snapshotHeight: number;
  snapShotType?: string;
};

export type FileMsgParams = {
  filePath: string;
  fileName: string;
  uuid: string;
  sourceUrl: string;
  fileSize: number;
  fileType?: string;
};

export type MergerMsgParams = {
  messageList: MessageItem[];
  title: string;
  summaryList: string[];
};

export type LocationMsgParams = {
  description: string;
  longitude: number;
  latitude: number;
};

export type AdvancedMsgParams = {
  text: string;
  messageEntityList: MessageEntity[];
};

export type AdvancedQuoteMsgParams = AdvancedMsgParams & {
  message: MessageItem;
  urls?: string[];
};

export type MarkMsgsAsReadParams = {
  conversationID: string;
  clientMsgIDList: string[];
};

export type QuoteMsgParams = {
  text: string;
  message: MessageItem;
  urls?: string[];
};

export type CustomMsgParams = {
  data: string;
  extension: string;
  description: string;
};

export type FaceMessageParams = {
  index: number;
  data: string;
};

export type SendMsgParams = {
  recvID: string;
  groupID: string;
  offlinePushInfo?: OfflinePush;
  message: MessageItem;
  isOnlineOnly?: boolean;
};

export type TypingUpdateParams = {
  recvID: string;
  msgTip: string;
};

/** Ways to crash the Go core on purpose when testing crash reporting (debug builds only). */
export type CoreCrashTriggerKind =
  | 'recovered_panic'
  | 'recovered_nil'
  | 'recovered_export'
  | 'fatal_panic'
  | 'fatal_nil';

export type ChangeInputStatesParams = {
  conversationID: string;
  focus: boolean;
};

export type GetInputStatesParams = {
  conversationID: string;
  userID: string;
};

export type OperateMessageParams = {
  conversationID: string;
  clientMsgID: string;
};

export type ToggleMessageReactionParams = OperateMessageParams & {
  emoji: string;
};

export type GetMessagesReactionsParams = {
  conversationID: string;
  clientMsgIDs: string[];
};

/** Params of `getClientMsgIDsBySeqs`. `seqs` are positive integers; duplicates are ignored by the core. */
export type GetClientMsgIDsBySeqsParams = {
  conversationID: string;
  seqs: number[];
};

export type SearchLocalParams = {
  conversationID: string;
  keywordList: string[];
  keywordListMatchType?: number;
  senderUserIDList?: string[];
  messageTypeList?: MessageType[];
  searchTimePosition?: number;
  searchTimePeriod?: number;
  pageIndex?: number;
  count?: number;
};

export type GetAdvancedHistoryMsgParams = {
  viewType: ViewType;
  count: number;
  startClientMsgID: string;
  conversationID: string;
  /** Skip filling isPinned/pinnedTime (one fewer server call) when only the latest message is needed, e.g. conversation previews. */
  skipPinnedInfo?: boolean;
};

export type GetAdvancedHistoryMsgAppParams = GetAdvancedHistoryMsgParams & {
  applicationType: string;
  chatCategory?: string;
};

export type FindMessageParams = {
  conversationID: string;
  clientMsgIDList: string[];
};

export type InsertGroupMsgParams = {
  message: MessageItem;
  groupID: string;
  sendID: string;
};

export type InsertSingleMsgParams = {
  message: MessageItem;
  recvID: string;
  sendID: string;
};

export type SetMessageLocalExParams = {
  conversationID: string;
  clientMsgID: string;
  localEx: string;
};

export declare type UploadFileParams = {
  name: string;
  contentType: string;
  uuid: string;
  cause?: string;
  filepath: string;
};

export type UploadLogsParams = {
  line: number;
  ex?: string;
};

export type LogsParams = {
  logLevel: number;
  file: string;
  line: number;
  msgs: string;
  err: string;
  keyAndValue: string[];
};
export type GetPinnedMessageListParams = {
  conversationID: string;
  offset: number;
  pageSize: number;
};
