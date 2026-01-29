import { Colors } from "@constants/Colors";

export type ColorTypes = keyof typeof Colors.light & keyof typeof Colors.dark;

export interface KeyValue {
  id: string;
  name: string;
}