const { add, subtract, multiply, divide } = require("./calculator.js");

test ("sum two numbers", () => {
    expect(add(2,2)).toBe(4)
});
test ("subtract two numbers", () => {
    expect(subtract(2,2)).toBe(0)
});
test ("multiply two numbers", () => {
    expect(multiply(3,2)).toBe(6)
});
test ("divide two numbers", () => {
    expect(divide(2,2)).toBe(1)
});