import Candidate from "../../../models/candidate.js";
import { asyncHandler } from '../middlewares/error-middleware.js';
import getUserByRole from "../../../services/candidate-service.js";
import { logger } from "../../../utils/logger/app-logger.js";
import User from "../../../models/user.js";

// POST route to add a Candidate

export const addCandidateByRole =  asyncHandler(async(req,res) => {
    const {id} = req.params;

    logger.info(`Getting user data with id : ${id}`);

    const userData = await getUserByRole(id);

    if(!userData){
        logger.error(`User data with ID ${id} not found`);
        return res.status(404).json({
            success:false,
            message:'Product not found'
        });
    }
     // create a new user document using the Mongoose model
     const newCandidate = new Candidate(userData);

     logger.success(`Found UserData:${newCandidate}`);

     // save the new user to the database
     const response = await newCandidate.save();
     res.status(200).json({
        response:response,
        success:true,
        data:product
     });
});

// update the Candidate

export const updateCandidate = async(req,res) => {
    try{
        const candidateId = req.user;
     const {currentCandidate, newCandidate} = req.body;

     const user = await Candidate.findById(candidateId);

    const isMatch = await user.getUserByRole(currentCandidate);
     if(!isMatch)
     return res.status(403).json({message:'Current Candidate  not have admin'});

    //  update the user's 
     user.candidate = newCandidate
     await user.save();

     res.status(200).json({message:'Candidate Updated Successfully'});
    } catch(err){
      res.status(500).json({message:'Server error'});
    }
};

// delete the Candidate
export const deleteCandidate = async(req,res) =>{
    try{
        const candidateId = req.user;
    //  const {currentCandidate, newCandidate} = req.body;

     const user = await Candidate.findByIdAndDelete(candidateId);

     if(!user)
     return res.status(404).json({message:'Candidate not found'});
     logger.error('candidate not found');

    //  update the user's 
    //  user.candidate = newCandidate
    //  await user.save();
    res.status(200).json({message:'Candidate deleted Successfully'});
    logger.success('candidate deleted successfully');
    } catch(err){
      res.status(500).json({message:'Server error'});
    } 
};

// let's start voting
export const votingByUser = async(req,res) => {
    // no admin can vote
    // user can only vote one
    try{
      const candidateID = req.params.candidateID;
      const userId = req.user.id;
    //   Find the Candidate document with the specified candidateID
    const candidate = await Candidate.findById(candidateID);
      if(!candidate){
        logger.error('Candidate not found');
        return res.status(404).json({message:'Candidate not found'});
      }
      const user = await User.findById(userId);
      if(!user){
        return res.status(404).json({message: 'user not found'});
      }

      if(!user.isVoted){
        res.status(400).json({message:'You have already voted'});
      }

      if(!user.role === 'admin'){
        res.status(403).json({message: 'admin is not allowed'});
      }

    //   Update the Candidate document to record the vote
    candidate.votes.push({user:userId})
    candidate.voteCount++;
    await candidate.save();

    // update the user document
    user.isVoted = true
    await user.save();
    } catch(err){
        res.status(500).json({message:'Server error'});
    }
};

// vote count

export const voteCount = async(req,res) => {
    try{
    //find all candidate $ sort them by voteCount in descending order
    const candidate = await Candidate.find().sort({voteCount:'desc'});

    //Map the candidates to only return their name and voteCount
    const voteRecord = candidate.map((data) => {
        return{
            party:data.party,
            count:data.voteCount
        }
    });
    return res.status(200).json(voteRecord);
    }catch(err){
        res.status(500).json({message:'Server error'});
    }
};







// router.post('/', async(req , res) => {
//  try{
//     const data = req.body

//     // create a new user document using the Mongoose model
//     const newCandidate = new Candidate(data);

//     // save the new user to the database
//     const response = await newCandidate.save();
//     console.log('data saved');
//     res.status(200).json({response:response});
//  }

//  catch(err){
//     console.log(err);
//     res.status(500).json({error:'Internal server Error'});
//  }
// });