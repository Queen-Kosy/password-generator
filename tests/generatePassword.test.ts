import { generatePassword } from "../src/generatePassword";

describe("generatePassword", () => {
  test("should generate password with correct length", () => {
    const pwd = generatePassword(10, "low");
    expect(pwd).toHaveLength(10);
  });

  test("should throw error for invalid length", () => {
    expect(() => generatePassword(0, "low")).toThrow("Password length must be greater than 0");
  });

  test("should generate low strength password with only lowercase letters", () => {
    const pwd = generatePassword(20, "low");
    expect(/^[a-z]+$/.test(pwd)).toBe(true);
  });

  test("should generate medium strength password with letters and numbers", () => {
    const pwd = generatePassword(20, "medium");
    expect(/[A-Z]/.test(pwd) || /[0-9]/.test(pwd)).toBe(true);
  });

  test("should generate high strength password with letters, numbers, and symbols", () => {
    const pwd = generatePassword(30, "high");
    expect(/[!@#$%^&*()_+\[\]{}|;:,.<>?]/.test(pwd)).toBe(true);
  });

  test("should throw error for invalid strength", () => {
    expect(() => generatePassword(10, "invalid" as any)).toThrow("Invalid strength level");
  });
});
