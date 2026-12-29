import mongoose, { Schema, Document } from 'mongoose';

/**
 * Govt Prep — one document per user, whole state as a JSON string.
 * Its own collection: nothing here can touch `googlepreps` (Interview Prep)
 * or `practicelabs` (Practice Lab).
 */
export interface IGovtPrep extends Document {
  userId: string;
  payload: string;
  updatedAt: Date;
}

const GovtPrepSchema: Schema = new Schema(
  {
    userId: { type: String, required: true, unique: true },
    payload: { type: String, default: '{}' },
  },
  { timestamps: true },
);

const GovtPrep = mongoose.models.GovtPrep || mongoose.model<IGovtPrep>('GovtPrep', GovtPrepSchema);
export default GovtPrep;
