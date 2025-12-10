import { CollectionTag } from "./collectionTag";
import { Pen } from "./pen";
import { ReactionCollection } from "./reactionCollection";
import { User } from "./user";
import { ViewCollection } from "./viewCollection";

export interface Collection {
  id: number;
  title: string;
  description: string;

  user_id: string;
  user: User;

  c_view: number;
  c_like: number;
  c_love: number;
  c_comment: number;

  pen: Pen[];
  collectionTag: CollectionTag[];
  reactionCollection: ReactionCollection[];
  viewCollection: ViewCollection[];
  comment: Comment[];

  createdAt: Date;
  updatedAt: Date;
}
