import { Collection } from "./collection";
import { User } from "./user";

export interface ReactionCollection {
  id: number;

  user_id: string;
  user: User;

  collection_id: number;
  collection: Collection;

  type: string;
  is_active: boolean;

  createdAt: Date;
}
