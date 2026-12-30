import { contextBridge, ipcRenderer } from 'electron'
import type { AiFriendApi, AppStatus } from '../shared/ipc'

const api: AiFriendApi = {
  getStatus: () => ipcRenderer.invoke('app:get-status') as Promise<AppStatus>
}

contextBridge.exposeInMainWorld('aiFriend', api)
