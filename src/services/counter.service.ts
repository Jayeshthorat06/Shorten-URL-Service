import Counter from '../models/counter.model';

export async function getNextSequence(
    sequenceName: string
): Promise<number> {

    const counter = await Counter.findOneAndUpdate(
        { _id: sequenceName },
        {
            $inc: {
                sequence_value: 1
            }
        },
        {
            new: true,
            upsert: true
        }
    );

    return counter.sequence_value;
}