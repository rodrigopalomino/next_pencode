import { Collection } from "./collection";
import { Tag } from "./tag";

export interface CollectionTag {
  id: number;

  collection_id: number;
  collection: Collection;

  tag_id: number;
  tag: Tag;
}
