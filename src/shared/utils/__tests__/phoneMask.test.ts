import { formatPhoneNumber, validatePhoneNumber } from "../phoneMask";

describe("formatPhoneNumber", () => {
  it("returns empty string for empty input", () => {
    expect(formatPhoneNumber("")).toBe("");
  });

  it("removes non-digit characters", () => {
    expect(formatPhoneNumber("abc123def456")).toBe("1234 56");
  });

  it("formats single digit", () => {
    expect(formatPhoneNumber("0")).toBe("0");
  });

  it("formats up to 4 digits without space", () => {
    expect(formatPhoneNumber("0123")).toBe("0123");
  });

  it("formats 5-7 digits with one space", () => {
    expect(formatPhoneNumber("0123456")).toBe("0123 456");
  });

  it("formats full 10-digit phone number", () => {
    expect(formatPhoneNumber("0123456789")).toBe("0123 456 789");
  });

  it("truncates beyond 10 digits", () => {
    expect(formatPhoneNumber("0123456789012")).toBe("0123 456 789");
  });

  it("handles input with spaces and dashes", () => {
    expect(formatPhoneNumber("012-345-6789")).toBe("0123 456 789");
  });

  it("handles input with parentheses", () => {
    expect(formatPhoneNumber("(012)345-6789")).toBe("0123 456 789");
  });

  it("handles input with plus prefix", () => {
    expect(formatPhoneNumber("+0123456789")).toBe("0123 456 789");
  });
});

describe("validatePhoneNumber", () => {
  it("returns true for valid 10-digit number starting with 0", () => {
    expect(validatePhoneNumber("0123456789")).toBe(true);
  });

  it("returns true for formatted valid number", () => {
    expect(validatePhoneNumber("0123 456 789")).toBe(true);
  });

  it("returns false for number not starting with 0", () => {
    expect(validatePhoneNumber("1234567890")).toBe(false);
  });

  it("returns false for number shorter than 10 digits", () => {
    expect(validatePhoneNumber("012345678")).toBe(false);
  });

  it("returns false for number longer than 10 digits", () => {
    expect(validatePhoneNumber("01234567890")).toBe(false);
  });

  it("returns false for empty string", () => {
    expect(validatePhoneNumber("")).toBe(false);
  });

  it("returns false for non-numeric input", () => {
    expect(validatePhoneNumber("abcdefghij")).toBe(false);
  });

  it("handles input with special characters", () => {
    expect(validatePhoneNumber("0123-456-789")).toBe(true);
  });
});
