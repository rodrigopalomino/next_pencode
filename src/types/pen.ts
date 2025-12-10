import { Collection } from "./collection";
import { Comment } from "./comment";
import { PennTag } from "./penTag";
import { ReactionPen } from "./reactionPen";
import { User } from "./user";
import { ViewPen } from "./viewPen";

export interface Pen {
  id: number;
  title: string;

  code_html: string;
  code_css: string;
  code_js: string;

  c_view: number;
  c_like: number;
  c_love: number;
  c_comment: number;

  user_id: string;
  user: User;

  collection_id: number | null;
  collection: Collection | null;

  comment: Comment[];
  pennTag: PennTag[];
  reactionPen: ReactionPen[];
  viewPen: ViewPen[];

  createdAt: Date;
  updatedAt: Date;
}
