// Your tests here
import { pointsForWord, isPalindrome } from "../utils";

describe("pointsForWord", () => {
  it("calculates the total points for a word (1 point per vowel, 2 per consonant)", () => {
    const word = "test";
    const points = pointsForWord(word);
    expect(points).toBe(7);
  });

  it("handles uppercase and lowercase input", () => {
    const word = "tEsT";
    const points = pointsForWord(word);
    expect(points).toBe(7);
  });
});

describe("isPalindrome", () => {
  it("should return true for a simple palindrome", () => {
    expect(isPalindrome("racecar")).toBe(true);
  });

  it("should return false for a non-palindrome", () => {
    expect(isPalindrome("car")).toBe(false);
  });

  it("should return true for a mixed-case palindrome", () => {
    expect(isPalindrome("RaceCar")).toBe(true);
  });

  it("should return false for an empty string", () => {
    expect(isPalindrome("")).toBe(false);
  });
  it("should throw an error for non-alphabetic input", () => {
    expect(() => isPalindrome("r2d2")).toThrow();
    expect(() => isPalindrome("test!")).toThrow();
  });

  it("should throw an error for non-string input", () => {
    expect(() => isPalindrome(123)).toThrow();
    expect(() => isPalindrome(null)).toThrow();
    expect(() => isPalindrome(undefined)).toThrow();
  });
});
