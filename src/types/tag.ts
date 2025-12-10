import { CollectionTag } from "./collectionTag";
import { PennTag } from "./penTag";

export interface Tag {
  id: number;
  name: string;

  collectionTag: CollectionTag[];
  pennTag: PennTag[];
}
