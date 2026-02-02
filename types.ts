
export interface Participant {
  id: string;
  name: string;
}

export interface DrawResult {
  from: Participant;
  to: Participant;
  blessing?: string;
}

export enum AppState {
  SETUP = 'SETUP',
  DRAWING = 'DRAWING',
  RESULTS = 'RESULTS'
}
