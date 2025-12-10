import { Pen } from "./pen";
import { User } from "./user";

export interface ReactionPen {
  id: number;

  user_id: string;
  user: User;

  pen_id: number;
  pen: Pen;

  type: string;
  is_active: boolean;

  createdAt: Date;
}
