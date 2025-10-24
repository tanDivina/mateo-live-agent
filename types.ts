
export enum TranscriptionRole {
  USER = 'user',
  MODEL = 'model',
}

export interface TranscriptionEntry {
  role: TranscriptionRole;
  text: string;
}

export enum SessionState {
  IDLE = 'idle',
  CONNECTING = 'connecting',
  // FIX: Removed typo in enum member.
  CONNECTED = 'connected',
  ERROR = 'error',
}