export type PageId =
  | "home"
  | "risks"
  | "equipment"
  | "quiz";

export interface NavItem {
  id: PageId;
  label: string;
}