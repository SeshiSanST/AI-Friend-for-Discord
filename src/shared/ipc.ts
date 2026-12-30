export type RuntimeState =
  | 'stopped'
  | 'starting'
  | 'online'
  | 'degraded'
  | 'failed'

export interface AppStatus {
  appName: string
  version: string
  platform: string
  runtimeState: RuntimeState
}

export interface AiFriendApi {
  getStatus: () => Promise<AppStatus>
}

declare global {
  interface Window {
    aiFriend: AiFriendApi
  }
}
