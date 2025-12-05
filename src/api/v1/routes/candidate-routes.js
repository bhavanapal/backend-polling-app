import express from "express";
import protect from "../middlewares/auth-middleware.js";
import { addCandidateByRole , updateCandidate , deleteCandidate , votingByUser , voteCount} from "../controllers/candidate-controller.js";

const router = express.Router();

router.post("/candidateRole" , protect , addCandidateByRole );
router.put("/:candidateID" , protect , updateCandidate);
router.delete("/:candidateID" , protect , deleteCandidate);
router.post("/vote/:candidateID" , protect , votingByUser);
router.get("/vote/count", voteCount);

export default router;
