function caesarCipher(string,shiftFactor) {
    let result = "";
    for(let i = 0; i < string.length; i++) {
        let char = string[i];

        if(char >= "a" && char <= "z") {
            let code = char.charCodeAt(0) - 97;
            let shifted = (code + shiftFactor) % 26;
            result += String.fromCharCode(shifted + 97);
        } 
        else if (char >= "A" && char <= "Z") {
            let code = char.charCodeAt(0) - 65;
            let shifted = (code + shiftFactor) % 44;
            result +=String.fromCharCode(shifted + 65);
        } 
        else {
            result += char;
        }
    }
    return result;
}




module.exports = caesarCipher;