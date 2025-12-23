
export type AppView = 'translator' | 'workflow' | 'destinations' | 'history' | 'live';

export interface TranslationStatus {
  lang: string;
  status: 'idle' | 'loading' | 'success' | 'error';
  content?: string;
  error?: string;
}

// Added missing ResizeMode enum for constants and workflow configuration
export enum ResizeMode {
  EIGHT_SIZES = '8-Sizes (Social)',
  THREE_SIZES = '3-Sizes (Standard)',
  FOUR_SIZES_META = '4-Sizes (Meta Ads)',
}

// Added missing BackgroundMode enum for workflow configuration
export enum BackgroundMode {
  BLUR = 'Blur',
  SOLID = 'Solid Color',
}

// Added missing InputSource interface for workflow configuration
export interface InputSource {
  id: string;
  path: string;
  name: string;
  type: 'folder' | 'file';
  selected: boolean;
}

// Added missing WorkflowConfig interface for workflow management
export interface WorkflowConfig {
  inputs: InputSource[];
  outputFolder: string;
  keepFolderTree: boolean;
  resizeMode: ResizeMode;
  bgMode: BackgroundMode;
  bgColor: string;
  blurSigma: number;
  destinationTag: string;
  copyToUnc: boolean;
  uploadGcs: boolean;
  gcsBucket: string;
  gcsStream: string;
  updateAsana: boolean;
  asanaTaskUrls: string;
}

// Added missing LogEntry interface for workflow logging
export interface LogEntry {
  id: string;
  timestamp: string;
  level: 'info' | 'warning' | 'error';
  message: string;
}

// Added missing Destination interface for storage target mapping
export interface Destination {
  id: string;
  tag: string;
  folderPath: string;
  updatedAt: string;
}
