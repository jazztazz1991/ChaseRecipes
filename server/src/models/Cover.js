import mongoose from 'mongoose'

// The binder's front cover. There is only ever one, and it lives in the database rather
// than the code so the family photo and names stay out of the public repo.
const coverSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    dedication: { type: String, trim: true },
    recipient: { type: String, trim: true },
    captionLines: { type: [String], default: [] },
    // The note shown at the top of Contents, the first page inside the cover.
    welcome: {
      paragraphs: { type: [String], default: [] },
      signature: { type: String, trim: true },
    },
    photo: {
      data: Buffer,
      contentType: String,
    },
  },
  { timestamps: true },
)

export const Cover = mongoose.model('Cover', coverSchema)
