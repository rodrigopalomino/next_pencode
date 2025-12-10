import { Collection } from "./collection";
import { Pen } from "./pen";
import { ReactionCollection } from "./reactionCollection";
import { ReactionPen } from "./reactionPen";
import { ViewCollection } from "./viewCollection";
import { ViewPen } from "./viewPen";

export interface User {
  id: string;
  fullname: string;
  username: string;
  email: string;
  password: string;

  role: Role;

  createdAt: Date;
  updatedAt: Date;

  pens: Pen[];
  collection: Collection[];
  comment: Comment[];
  reactionPen: ReactionPen[];
  reactionCollection: ReactionCollection[];
  viewPen: ViewPen[];
  viewCollection: ViewCollection[];
}

export type Role = "USER" | "ADMIN";
