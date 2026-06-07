import mongoose, { Schema, Document } from 'mongoose';

export interface IURL extends Document {
    urlId: number;
    url: string;
    short_url: string;
    created_date: Date;
}

const URLSchema = new Schema<IURL>({
    urlId: {
        type: Number,
        required: true,
        unique: true
    },
    url: {
        type: String,
        required: true
    },
    short_url: {
        type: String,
        unique: true
    },
    created_date: {
        type: Date,
        default: Date.now
    }
});

export default mongoose.model<IURL>(
    'URL',
    URLSchema,
    'api_logs'
);