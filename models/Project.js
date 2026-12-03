import { Schema, model } from 'mongoose'
const projectSchema = new Schema({

    name: { type: String, required: true, trim: true },
    description: { type: String, trim: true, default: '' },
    user: { // The owner of this project
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    
})
const Project = model('Project', projectSchema); // Turn the blueprint into a usable model
export default Project