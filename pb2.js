function  onlyCharacter(str) {
    if(typeof str !=='string'){
        return "Invalid";
    }
    const removeSpace = str.split(' ').join('');
    const Result = removeSpace.toUpperCase();
    return Result;
}

const str = onlyCharacter("  h e llo wor   ld" )
console.log(str);