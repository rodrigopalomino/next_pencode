import { Pen } from "./pen";
import { User } from "./user";

export interface ViewPen {
  id: number;

  user_id: string;
  user: User;

  pen_id: number;
  pen: Pen;

  ip_address: string;
  createdAt: Date;
}
