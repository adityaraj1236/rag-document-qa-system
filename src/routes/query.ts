import express from "express"
import { searchQuery } from "../controllers/query";


const router =  express.Router() ;

router.post("/search" , searchQuery);
export default router;
