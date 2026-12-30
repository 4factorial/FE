export type Scope = 0 | 1 | 2;
export type Notice = [board: 1 | 2, title: string, path: string];
export interface Message {
  q: string;
  s: Scope;
}
export interface Conversation {
  id: number;
  items: Message[];
  star?: boolean;
}
