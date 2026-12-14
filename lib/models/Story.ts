import { Schema, models, model } from 'mongoose'
const StorySchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', index: true, required: true },
    title: { type: String, default: 'Untitled story' },
    prompt: String,
    mode: String,
    style: String,
    slides: { type: [Schema.Types.Mixed], default: [] },
    theme: { type: Schema.Types.Mixed, default: {} },
    caption: String,
    hashtags: [String],
    emojis: [String],
    status: { type: String, enum: ['draft', 'live', 'expired'], default: 'draft', index: true },
    slug: { type: String, unique: true, sparse: true },
    publishedAt: Date,
    expiresAt: { type: Date, index: true },
    stats: {
      views: { type: Number, default: 0 },
      reactions: { type: Number, default: 0 },
      completed: { type: Number, default: 0 },
    },
  },
  { timestamps: true }
)
export const Story = models.Story || model('Story', StorySchema)
const EventSchema = new Schema({
  storyId: { type: Schema.Types.ObjectId, index: true },
  ownerId: { type: Schema.Types.ObjectId, index: true },
  type: { type: String, enum: ['view', 'react', 'complete'] },
  emoji: String,
  hour: Number,
  viewer: String,
  at: { type: Date, default: Date.now },
})
export const StoryEvent = models.StoryEvent || model('StoryEvent', EventSchema)
