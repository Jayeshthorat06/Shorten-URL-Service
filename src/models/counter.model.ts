import mongoose, { Schema } from 'mongoose';

export interface ICounter {
    _id: string;
    sequence_value: number;
}

const CounterSchema = new Schema<ICounter>({
    _id: {
        type: String,
        required: true
    },
    sequence_value: {
        type: Number,
        default: 0
    }
});

export default mongoose.model<ICounter>(
    'Counter',
    CounterSchema
);