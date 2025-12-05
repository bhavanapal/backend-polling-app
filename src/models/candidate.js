import mongoose from "mongoose";

const candidateSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    question:{
        type:String, 
        required:true
    },
    options:[
        {
            option:String,
            votes:{type:Number, default:0},
        },
    ],
    votes:[
        {
            user:{ //createBy insted of user
                type:mongoose.Schema.Types.ObjectId,
                ref:'User',
                required:true,
            },
            votedAt:{
                type:Date,
                default: Date.now()
            }
        }
    ]
    },
    {timestamps: true}
);

 const Candidate = mongoose.model("Candidate", candidateSchema);
 export default Candidate;
