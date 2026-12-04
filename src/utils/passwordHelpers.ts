import bcrypt from "bcryptjs";

const hashPassword = async (plainPassword: string) => {
  const hashedPassword = await bcrypt.hash(plainPassword, 10);
  return hashedPassword;
};

const compareHash = async (plainPassword: string, hashedPassword: string) => {
  const isMatch = await bcrypt.compare(plainPassword, hashedPassword);
  return isMatch;
};

export const passwordHelpers = {
  hashPassword,
  compareHash,
};
