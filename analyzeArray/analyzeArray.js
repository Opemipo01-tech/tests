function average(array) {
    let result = "";

    let total = array.reduce((prevNum,currNum) => 
      prevNum + currNum,0)
    result = (total)/(array.length);
    return result;
}

function min (array) {
    let values = array
   let min = values[0];
   for(let i = 1; i < array.length; i++) {
    let currentNumber = values[i];
    if(currentNumber < min) {
        min = currentNumber
    }
   }
   return min;
}

function max (array) {
    let values = array
   let max = values[0];
   for(let i = 1; i < array.length; i++) {
    let currentNumber = values[i];
    if(currentNumber > max) {
        max = currentNumber
    }
   }
   return max;
}

function lengthOfArray(array) {
    return array.length;
}

function analyzeArray(array) {
    return {average : average(array),
            min : min(array),
            max : max(array),
            length : lengthOfArray(array)
    };
}

module.exports = analyzeArray