import { Schema, model } from 'mongoose'

const taskSchema = new Schema({
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true, default: '' },
    status: {
        type: String,
        enum: ['To Do', 'In Progress', 'Done'],
        default: 'To Do',
    },
    project: { // The project this task belongs to
        type: Schema.Types.ObjectId,
        ref: 'Project',
        required: true,
    },
})
const Task = model('Task', taskSchema); // Turn the blueprint into a usable model
export default Task;