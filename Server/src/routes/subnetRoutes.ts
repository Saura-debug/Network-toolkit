import express from "express";

import {
  calculateSubnet
} from "../controllers/subnetController";

const router = express.Router();

router.post("/cal", calculateSubnet);

export default router;