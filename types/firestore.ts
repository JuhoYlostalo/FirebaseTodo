import { Timestamp } from "../firebase/config"

export interface Task {
  taskName: string;
  isDone: boolean;
  createdAt: Timestamp;
}

export interface Category {
  title: string;
  items: Task[];
}

export interface TodoDocument {
  categories: Category[];
}
