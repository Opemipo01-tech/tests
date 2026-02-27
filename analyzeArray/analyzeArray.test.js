const analyzeArray = require("./analyzeArray.js")

test ("It works perfectly(it returns the average,min,max, and length)", () => {
    const array = [1,8,3,4,2,6]
    expect(analyzeArray(array)).toEqual({average : 4,
                            min : 1,
                            max : 8,
                            length:6
    })
});