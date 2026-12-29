import * as authService from "../services/auth.services.js";

export const createUser = async (req, res) => {
  const { name, email, password } = req.body;
  const result = await authService.createUser({ name, email, password });
  res.status(201).json({
    status: "created successfully!!!",
    result,
  });
};
