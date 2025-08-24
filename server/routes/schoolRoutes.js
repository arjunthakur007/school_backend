import express from "express"
import { addSchool, schoolList } from "../controllers/schoolControllers.js";

const schoolRouter = express.Router();

// //Route  - "/api/user/add"
//Des    - for adding school
//Access - Public
//Method - POST
//Params - none
//Body   - none
schoolRouter.post("/add", addSchool )

// //Route  - "/api/user/list"
//Des    - for getting school list
//Access - Public
//Method - GET
//Params - none
//Body   - none
schoolRouter.get("/list", schoolList )

export default schoolRouter;