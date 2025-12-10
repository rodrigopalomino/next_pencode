import { Collection } from "./collection";
import { User } from "./user";

export interface ViewCollection {
  id: number;

  user_id: string;
  user: User;

  collection_id: number;
  collection: Collection;

  ip_address: string;
  createdAt: Date;
}
