import { Schema, models, model } from "mongoose";

export interface ICategory {
  _id?: string;
  name: string;
  slug: string;
  image: string;
  parent?: string | null;
}

const CategorySchema = new Schema<ICategory>({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  image: { type: String, required: true },
  parent: { type: String, default: null },
});

export default models.Category || model<ICategory>("Category", CategorySchema);
