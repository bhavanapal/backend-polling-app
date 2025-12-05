import Candidate from '../models/candidate.js';

/***
 * Get a User by Role
 * @param {String} id - User ID
 * @returns {Promise<Object>} - Product object
 */

const getUserByRole = async (id) => {
    try{
        const user = await Candidate.findById(id).lean();
        return user.role === 'admin';
    }catch(err){
        return false;
    }   
};

export default getUserByRole;