import mongoose, { Schema } from "mongoose";
import mongooseAggregatePagnate from "mongoose-aggregate-paginate"

const commentSchema = new Schema(
    {
        content: {
            type: String,
            require: true
        },
        video: {
            type: Schema.Types.ObjectId,
            ref: "Video"
        },
        owner: {
            type: Schema.Types.ObjectId,
            ref: "User"
        }
    }, 
    {timestamps: true})

commentSchema.plugin(mongooseAggregatePagnate)

export const Comment = mongoose.model("Comment", commentSchema)