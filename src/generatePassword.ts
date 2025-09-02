type Strength = "low" | "medium" | "high";

export function generatePassword(length: number, strength: Strength): string {
  if (length <= 0) {
    throw new Error("Password length must be greater than 0");
  }

  const lower = "abcdefghijklmnopqrstuvwxyz";
  const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const digits = "0123456789";
  const symbols = "!@#$%^&*()_+[]{}|;:,.<>?";

  let chars = "";

  switch (strength) {
    case "low":
      chars = lower;
      break;
    case "medium":
      chars = lower + upper + digits;
      break;
    case "high":
      chars = lower + upper + digits + symbols;
      break;
    default:
      throw new Error("Invalid strength level");
  }

  let password = "";
  for (let i = 0; i < length; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
  }

  return password;
}