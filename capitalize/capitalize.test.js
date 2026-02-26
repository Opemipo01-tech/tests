const captalize = require("./capitalize")

test("expects first letter of a string to be capitalized", () => {
    expect(captalize(("ahmad"))).toBe("Ahmad")
});