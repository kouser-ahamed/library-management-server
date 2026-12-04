import { RequestHandler } from "express";
import { passwordHelpers } from "../../utils/passwordHelpers";
import pool from "../../config/db";

const register: RequestHandler = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;

    const hashedPassword = passwordHelpers.hashPassword(password);

    const result = await pool.query(
      "INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING *",
      [name, email, hashedPassword, role],
    );

    res.send(201).json({
      message: "User registered successfully",
      data: result,
    });
  } catch (error: unknown) {
    res.send(500).json({
      message: error instanceof Error ? error.message : "Something went wrong",
      data: error,
    });
  }
};

export default { register };
