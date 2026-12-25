import { NativeEventEmitter, NativeModules, Platform } from 'react-native';
import {
  SelfUserInfo,
  UserOnlineState,
  BlackUserItem,
  FriendApplicationItem,
  FriendshipInfo,
  SearchedFriendsInfo,
  GroupApplicationItem,
  GroupItem,
  GroupMemberItem,
  ConversationItem,
  AdvancedGetMessageResult,
  GetFirstUnreadMessageResult,
  CardElem,
  MessageItem,
  SearchMessageResult,
  FriendUserItem,
  PublicUserItem,
  PinnedMsgInfo,
  GetPinnedMessageListResult,
  SearchPublicGroupsResult,
  MessageReactions,
  GetMessagesReactionsResult,
  GetClientMsgIDsBySeqsResult,
} from './types/entity';
import { LoginStatus, MessageReceiveOptType } from './types/enum';
import {
  GetPinnedMessageListParams,
  AccessFriendParams,
  AccessGroupParams,
  AddBlackParams,
  AddFriendParams,
  AtMsgParams,
  ChangeGroupMemberMuteParams,
  ChangeGroupMuteParams,
  ChangeInputStatesParams,
  CoreCrashTriggerKind,
  CreateGroupParams,
  CustomMsgParams,
  FaceMessageParams,
  FileMsgByPathParams,
  FileMsgParams,
  FindMessageParams,
  GetAdvancedHistoryMsgAppParams,
  GetAdvancedHistoryMsgParams,
  GetFriendApplicationListAsApplicantParams,
  GetFriendApplicationListAsRecipientParams,
  GetGroupApplicationListAsApplicantParams,
  GetGroupApplicationListAsRecipientParams,
  GetGroupMemberByTimeParams,
  GetGroupMemberParams,
  GetGroupMembersInfoParams,
  GetInputStatesParams,
  GetOneConversationParams,
  GetSelfApplicationUnhandledCountParams,
  GetSpecifiedFriendsParams,
  ImageMsgParams,
  InitOptions,
  InsertGroupMsgParams,
  InsertSingleMsgParams,
  JoinGroupParams,
  LocationMsgParams,
  LoginParams,
  LogsParams,
  MergerMsgParams,
  OffsetParams,
  OperateGroupParams,
  OperateMessageParams,
  ToggleMessageReactionParams,
  GetMessagesReactionsParams,
  GetClientMsgIDsBySeqsParams,
  PinConversationParams,
  QuoteMsgParams,
  RemarkFriendParams,
  SearchFriendParams,
  SearchGroupMemberParams,
  SearchGroupParams,
  SearchLocalParams,
  SendMsgParams,
  SetBurnDurationParams,
  SetConversationDraftParams,
  SetConversationParams,
  SetConversationPrivateParams,
  SetConversationRecvOptParams,
  SetGroupInfoParams,
  SetMessageLocalExParams,
  SoundMsgByPathParams,
  SoundMsgParams,
  SplitConversationParams,
  SplitConversationAppParams,
  TransferGroupParams,
  TypingUpdateParams,
  UpdateFriendsParams,
  UpdateMemberInfoParams,
  SetGroupRolePermissionsParams,
  UploadFileParams,
  UploadLogsParams,
  VideoMsgByPathParams,
  VideoMsgParams,
  AdvancedMsgParams,
  AdvancedQuoteMsgParams,
  MarkMsgsAsReadParams,
} from './types/params';

const LINKING_ERROR =
  `The package 'open-im-sdk-rn' doesn't seem to be linked. Make sure: \n\n` +
  Platform.select({ ios: "- You have run 'pod install'\n", default: '' }) +
  '- You rebuilt the app after installing the package\n' +
  '- You are not using Expo managed workflow\n';

const NativeOpenIMSDK: NativeOpenIMSDKInterface = NativeModules.OpenIMSDKRN
  ? NativeModules.OpenIMSDKRN
  : new Proxy(
      {},
      {
        get() {
          throw new Error(LINKING_ERROR);
        },
      }
    );

export const NativeOpenIMEmitter = new NativeEventEmitter(NativeOpenIMSDK);

export default NativeOpenIMSDK;

export interface NativeOpenIMSDKInterface {
  addListener: (eventType: string) => void;
  removeListeners: (count: number) => void;

  // login
  initSDK: (params: InitOptions, operationID: string) => Promise<unknown>;
  login: (params: LoginParams, operationID: string) => Promise<unknown>;
  logout: (operationID: string) => Promise<unknown>;
  getLoginStatus: (operationID: string) => Promise<LoginStatus>;
  getLoginUserID: (operationID: string) => Promise<string>;
  uploadFile: (
    params: UploadFileParams,
    operationID: string
  ) => Promise<{
    url: string;
  }>;

  // user
  getUsersInfo: (
    userIDList: string[],
    operationID: string
  ) => Promise<PublicUserItem[]>;
  getSelfUserInfo: (groupID: string, operationID: string) => Promise<SelfUserInfo>;
  setSelfInfo: (
    params: Partial<SelfUserInfo>,
    operationID: string
  ) => Promise<unknown>;
  subscribeUsersStatus: (
    userIDs: string[],
    operationID: string
  ) => Promise<UserOnlineState[]>;
  unsubscribeUsersStatus: (
    userIDs: string[],
    operationID: string
  ) => Promise<unknown>;
  getSubscribeUsersStatus: (operationID: string) => Promise<UserOnlineState[]>;
  setAppBackgroundStatus: (
    isBackground: boolean,
    operationID: string
  ) => Promise<unknown>;
  // Native method name is networkStatusChange (no trailing "d").
  networkStatusChange: (operationID: string) => Promise<unknown>;
  getUserStatus: (userIDList: string[], operationID: string) => Promise<UserOnlineState[]>;
  getSdkVersion: (operationID: string) => Promise<string>;
  /**
   * @deprecated Use setSelfInfo instead.
   */
  setGlobalRecvMessageOpt: (
    params: MessageReceiveOptType,
    operationID: string
  ) => Promise<unknown>;

  // friend relationShip
  acceptFriendApplication: (
    params: AccessFriendParams,
    operationID: string
  ) => Promise<unknown>;
  addBlack: (params: AddBlackParams, operationID: string) => Promise<unknown>;
  addFriend: (params: AddFriendParams, operationID: string) => Promise<unknown>;
  checkFriend: (
    friendUserIDList: string[],
    operationID: string
  ) => Promise<FriendshipInfo[]>;
  deleteFriend: (friendUserID: string, operationID: string) => Promise<unknown>;
  getBlackList: (operationID: string) => Promise<BlackUserItem[]>;
  getFriendApplicationListAsApplicant: (
    req: GetFriendApplicationListAsApplicantParams,
    operationID: string
  ) => Promise<FriendApplicationItem[]>;
  getFriendApplicationListAsRecipient: (
    req: GetFriendApplicationListAsRecipientParams,
    operationID: string
  ) => Promise<FriendApplicationItem[]>;
  getFriendApplicationUnhandledCount: (
    req: GetSelfApplicationUnhandledCountParams,
    operationID: string
  ) => Promise<number>;
  getFriendList: (
    filterBlack: boolean,
    operationID: string
  ) => Promise<FriendUserItem[]>;
  getFriendListPage: (
    params: OffsetParams & { filterBlack?: boolean },
    operationID: string
  ) => Promise<FriendUserItem[]>;
  getSpecifiedFriendsInfo: (
    params: GetSpecifiedFriendsParams,
    operationID: string
  ) => Promise<FriendUserItem[]>;
  updateFriends: (
    params: UpdateFriendsParams,
    operationID: string
  ) => Promise<unknown>;
  refuseFriendApplication: (
    params: AccessFriendParams,
    operationID: string
  ) => Promise<unknown>;
  removeBlack: (blackUserID: string, operationID: string) => Promise<unknown>;
  searchFriends: (
    params: SearchFriendParams,
    operationID: string
  ) => Promise<SearchedFriendsInfo[]>;
  setFriendRemark: (
    params: RemarkFriendParams,
    operationID: string
  ) => Promise<unknown>;

  // group
  createGroup: (
    params: CreateGroupParams,
    operationID: string
  ) => Promise<GroupItem>;
  joinGroup: (params: JoinGroupParams, operationID: string) => Promise<unknown>;
  inviteUserToGroup: (
    params: OperateGroupParams,
    operationID: string
  ) => Promise<unknown>;
  getJoinedGroupList: (operationID: string) => Promise<GroupItem[]>;
  getJoinedGroupListPage: (
    params: OffsetParams,
    operationID: string
  ) => Promise<GroupItem[]>;
  searchGroups: (
    params: SearchGroupParams,
    operationID: string
  ) => Promise<GroupItem[]>;
  getSpecifiedGroupsInfo: (
    groupIDs: string[],
    operationID: string
  ) => Promise<GroupItem[]>;
  setGroupInfo: (
    params: SetGroupInfoParams,
    operationID: string
  ) => Promise<unknown>;
  getGroupApplicationListAsRecipient: (
    req: GetGroupApplicationListAsRecipientParams,
    operationID: string
  ) => Promise<GroupApplicationItem[]>;
  getGroupApplicationListAsApplicant: (
    req: GetGroupApplicationListAsApplicantParams,
    operationID: string
  ) => Promise<GroupApplicationItem[]>;
  getGroupApplicationUnhandledCount: (
    req: GetSelfApplicationUnhandledCountParams,
    operationID: string
  ) => Promise<number>;
  acceptGroupApplication: (
    params: AccessGroupParams,
    operationID: string
  ) => Promise<unknown>;
  refuseGroupApplication: (
    params: AccessGroupParams,
    operationID: string
  ) => Promise<unknown>;
  getGroupMemberList: (
    params: GetGroupMemberParams,
    operationID: string
  ) => Promise<GroupMemberItem[]>;
  getSpecifiedGroupMembersInfo: (
    params: GetGroupMembersInfoParams,
    operationID: string
  ) => Promise<GroupMemberItem[]>;
  getUsersInGroup: (
    params: GetGroupMembersInfoParams,
    operationID: string
  ) => Promise<string[]>;
  searchGroupMembers: (
    params: SearchGroupMemberParams,
    operationID: string
  ) => Promise<GroupMemberItem[]>;
  setGroupMemberInfo: (
    params: UpdateMemberInfoParams,
    operationID: string
  ) => Promise<unknown>;
  setGroupAdminPermissions: (
    params: SetGroupRolePermissionsParams,
    operationID: string
  ) => Promise<unknown>;
  setGroupMemberPermissions: (
    params: SetGroupRolePermissionsParams,
    operationID: string
  ) => Promise<unknown>;
  getGroupMemberOwnerAndAdmin: (
    groupID: string,
    operationID: string
  ) => Promise<GroupMemberItem[]>;
  searchPublicGroups: (
    keyword: string,
    joinStatus: number,
    offset: number,
    count: number,
    operationID: string
  ) => Promise<SearchPublicGroupsResult>;
  getGroupMemberListByJoinTimeFilter: (
    params: GetGroupMemberByTimeParams,
    operationID: string
  ) => Promise<GroupMemberItem[]>;
  kickGroupMember: (
    params: OperateGroupParams,
    operationID: string
  ) => Promise<unknown>;
  changeGroupMemberMute: (
    params: ChangeGroupMemberMuteParams,
    operationID: string
  ) => Promise<unknown>;
  changeGroupMute: (
    params: ChangeGroupMuteParams,
    operationID: string
  ) => Promise<unknown>;
  transferGroupOwner: (
    params: TransferGroupParams,
    operationID: string
  ) => Promise<unknown>;
  dismissGroup: (groupID: string, operationID: string) => Promise<unknown>;
  quitGroup: (groupID: string, operationID: string) => Promise<unknown>;
  isJoinGroup: (groupID: string, operationID: string) => Promise<boolean>;

  // conversation & message
  getAllConversationList: (operationID: string) => Promise<ConversationItem[]>;
  getConversationListSplit: (
    params: SplitConversationParams,
    operationID: string
  ) => Promise<ConversationItem[]>;
  getConversationListSplitApp: (
    params: SplitConversationAppParams,
    operationID: string
  ) => Promise<ConversationItem[]>;
  getOneConversation: (
    params: GetOneConversationParams,
    operationID: string
  ) => Promise<ConversationItem>;
  getMultipleConversation: (
    conversationIDList: string[],
    operationID: string
  ) => Promise<ConversationItem[]>;
  getConversationIDBySessionType: (
    params: GetOneConversationParams,
    operationID: string
  ) => Promise<string>;
  getTotalUnreadMsgCount: (operationID: string) => Promise<number>;
  markMessagesAsReadByMsgID: (
    params: MarkMsgsAsReadParams,
    operationID: string
  ) => Promise<unknown>;
  markConversationMessageAsRead: (
    conversationID: string,
    operationID: string
  ) => Promise<unknown>;
  markAllConversationMessageAsRead: (operationID: string) => Promise<unknown>;
  pinMsg: (conversationID: string, clientMsgID: string, operationID: string) => Promise<unknown>;
  unpinMsg: (conversationID: string, clientMsgID: string, operationID: string) => Promise<unknown>;
  getPinnedMsgs: (conversationID: string, operationID: string) => Promise<PinnedMsgInfo[]>;
  getPinnedMessageList: (params: GetPinnedMessageListParams, operationID: string) => Promise<GetPinnedMessageListResult>;
  setConversation: (
    params: SetConversationParams,
    operationID: string
  ) => Promise<unknown>;
  setConversationDraft: (
    params: SetConversationDraftParams,
    operationID: string
  ) => Promise<unknown>;
  pinConversation: (
    params: PinConversationParams,
    operationID: string
  ) => Promise<unknown>;
  setConversationRecvMessageOpt: (
    params: SetConversationRecvOptParams,
    operationID: string
  ) => Promise<unknown>;
  setConversationPrivateChat: (
    params: SetConversationPrivateParams,
    operationID: string
  ) => Promise<unknown>;
  setConversationBurnDuration: (
    params: SetBurnDurationParams,
    operationID: string
  ) => Promise<unknown>;
  resetConversationGroupAtType: (
    conversationID: string,
    operationID: string
  ) => Promise<unknown>;
  hideConversation: (conversationID: string, operationID: string) => Promise<unknown>;
  hideAllConversations: (operationID: string) => Promise<unknown>;
  searchConversation: (keyword: string, operationID: string) => Promise<ConversationItem[]>;
  clearConversationAndDeleteAllMsg: (
    conversationID: string,
    operationID: string
  ) => Promise<unknown>;
  deleteConversationAndDeleteAllMsg: (
    conversationID: string,
    operationID: string
  ) => Promise<unknown>;

  createImageMessageFromFullPath: (
    imagePath: string,
    operationID: string
  ) => Promise<MessageItem>;
  createVideoMessageFromFullPath: (
    params: VideoMsgByPathParams,
    operationID: string
  ) => Promise<MessageItem>;
  createSoundMessageFromFullPath: (
    params: SoundMsgByPathParams,
    operationID: string
  ) => Promise<MessageItem>;
  createFileMessageFromFullPath: (
    params: FileMsgByPathParams,
    operationID: string
  ) => Promise<MessageItem>;
  createTextMessage: (
    text: string,
    operationID: string
  ) => Promise<MessageItem>;
  createUrlTextMessage: (
    text: string,
    urls: string,
    operationID: string
  ) => Promise<MessageItem>;
  createLogMessage: (content: string, level: string, operationID: string) => Promise<MessageItem>;
  createStickerMessage: (content: string, operationID: string) => Promise<MessageItem>;
  createTextAtMessage: (
    params: AtMsgParams,
    operationID: string
  ) => Promise<MessageItem>;
  getAtAllTag: (operationID: string) => Promise<string>;
  createAdvancedTextMessage: (
    params: AdvancedMsgParams,
    operationID: string
  ) => Promise<MessageItem>;
  createAdvancedQuoteMessage: (
    params: AdvancedQuoteMsgParams,
    operationID: string
  ) => Promise<MessageItem>;
  createImageMessageByURL: (
    params: ImageMsgParams,
    operationID: string
  ) => Promise<MessageItem>;
  createSoundMessageByURL: (
    params: SoundMsgParams,
    operationID: string
  ) => Promise<MessageItem>;
  createVideoMessageByURL: (
    params: VideoMsgParams,
    operationID: string
  ) => Promise<MessageItem>;
  createFileMessageByURL: (
    params: FileMsgParams,
    operationID: string
  ) => Promise<MessageItem>;
  createMergerMessage: (
    params: MergerMsgParams,
    operationID: string
  ) => Promise<MessageItem>;
  createForwardMessage: (
    params: MessageItem,
    operationID: string
  ) => Promise<MessageItem>;
  createLocationMessage: (
    params: LocationMsgParams,
    operationID: string
  ) => Promise<MessageItem>;
  createQuoteMessage: (
    params: QuoteMsgParams,
    operationID: string
  ) => Promise<MessageItem>;
  createCardMessage: (
    params: CardElem,
    operationID: string
  ) => Promise<MessageItem>;
  createCustomMessage: (
    params: CustomMsgParams,
    operationID: string
  ) => Promise<MessageItem>;
  createFaceMessage: (
    params: FaceMessageParams,
    operationID: string
  ) => Promise<MessageItem>;
  sendMessage: (
    params: SendMsgParams,
    operationID: string
  ) => Promise<MessageItem>;
  sendMessageNotOss: (
    params: SendMsgParams,
    operationID: string
  ) => Promise<MessageItem>;
  typingStatusUpdate: (
    params: TypingUpdateParams,
    operationID: string
  ) => Promise<unknown>;
  changeInputStates: (
    params: ChangeInputStatesParams,
    operationID: string
  ) => Promise<unknown>;
  getInputStates: (
    params: GetInputStatesParams,
    operationID: string
  ) => Promise<number[]>;
  revokeMessage: (
    params: OperateMessageParams,
    operationID: string
  ) => Promise<unknown>;
  editMessage: (
    params: OperateMessageParams & { content: string },
    operationID: string
  ) => Promise<MessageItem>;
  toggleMessageReaction: (
    params: ToggleMessageReactionParams,
    operationID: string
  ) => Promise<MessageReactions>;
  getMessagesReactions: (
    params: GetMessagesReactionsParams,
    operationID: string
  ) => Promise<GetMessagesReactionsResult>;
  deleteMessage: (
    params: OperateMessageParams,
    operationID: string
  ) => Promise<unknown>;
  deleteMessageFromLocalStorage: (
    params: OperateMessageParams,
    operationID: string
  ) => Promise<unknown>;
  deleteAllMsgFromLocal: (operationID: string) => Promise<unknown>;
  deleteAllMsgFromLocalAndSvr: (operationID: string) => Promise<unknown>;
  searchLocalMessages: (
    params: SearchLocalParams,
    operationID: string
  ) => Promise<SearchMessageResult>;
  getAdvancedHistoryMessageList: (
    params: GetAdvancedHistoryMsgParams,
    operationID: string
  ) => Promise<AdvancedGetMessageResult>;
  getAdvancedHistoryMessageListReverse: (
    params: GetAdvancedHistoryMsgParams,
    operationID: string
  ) => Promise<AdvancedGetMessageResult>;
  getAdvancedHistoryMessageListApp: (
    params: GetAdvancedHistoryMsgAppParams,
    operationID: string
  ) => Promise<AdvancedGetMessageResult>;
  getAdvancedHistoryMessageListReverseApp: (
    params: GetAdvancedHistoryMsgAppParams,
    operationID: string
  ) => Promise<AdvancedGetMessageResult>;
  getFirstUnreadMessage: (
    conversationID: string,
    operationID: string
  ) => Promise<GetFirstUnreadMessageResult>;
  getClientMsgIDsBySeqs: (
    params: GetClientMsgIDsBySeqsParams,
    operationID: string
  ) => Promise<GetClientMsgIDsBySeqsResult>;
  findMessageList: (
    params: FindMessageParams[],
    operationID: string
  ) => Promise<SearchMessageResult>;
  insertGroupMessageToLocalStorage: (
    params: InsertGroupMsgParams,
    operationID: string
  ) => Promise<unknown>;
  insertSingleMessageToLocalStorage: (
    params: InsertSingleMsgParams,
    operationID: string
  ) => Promise<unknown>;
  setMessageLocalEx: (
    params: SetMessageLocalExParams,
    operationID: string
  ) => Promise<unknown>;
  uploadLogs: (params: UploadLogsParams, operationID: string) => Promise<unknown>;
  logs: (params: LogsParams, operationID: string) => Promise<unknown>;
  unInitSDK: (operationID: string) => Promise<unknown>;
  updateFcmToken: (fcmToken: string, expireTime: number, project: string, operationID: string) => Promise<void>;
  setAppBadge: (appUnreadCount: number, project: string, operationID: string) => Promise<void>;
  addUserCommand: (type: number, uuid: string, value: string, operationID: string) => Promise<unknown>;
  deleteUserCommand: (type: number, uuid: string, operationID: string) => Promise<unknown>;
  getAllUserCommands: (type: number, operationID: string) => Promise<unknown>;
  /** Rejects unless the build is debuggable or the app opted in to the crash trigger. */
  debugTriggerCoreCrash?: (kind: CoreCrashTriggerKind) => Promise<boolean>;
}
