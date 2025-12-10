import { Collection } from "./collection";
import { Pen } from "./pen";
import { User } from "./user";

export interface Comment {
  id: number;

  user_id: string;
  user: User;

  pen_id: number | null;
  pen: Pen | null;

  collection_id: number | null;
  collection: Collection | null;

  content: string;
  status: boolean;

  createdAt: Date;
}
