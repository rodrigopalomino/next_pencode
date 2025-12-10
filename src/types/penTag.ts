import { Pen } from "./pen";
import { Tag } from "./tag";

export interface PennTag {
  id: number;

  pen_id: number;
  pen: Pen;

  tag_id: number;
  tag: Tag;
}
