const caesarCipher = require("./caesarCipher.js")

test ("wraps from z to a", () => {
    expect(caesarCipher("xyz",3)).toBe("abc")
});
test ("It should be case sensitive", () => {
    expect(caesarCipher("HeLlO",3)).toBe("KhOoR")
});
test ("It should leave non alphabetical characters unchanged", () => {
    expect(caesarCipher("Hello, World!",3)).toBe("Khoor, Zruog!")
})