import express from "express";
import cors from "cors";

import subnetRoutes from "./routes/subnetRoutes";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/subnet", subnetRoutes);

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});