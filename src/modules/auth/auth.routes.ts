import { Router } from "express";

const authRouter = Router();

authRouter.post("/register", (req, res) => {
  res.send("User registered successfully");
});

export default authRouter;
