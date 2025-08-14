//Problem-01 : Train TT's Fine Calculator 
function totalFine( fare ) {
    if(fare <= 0 || typeof fare !== 'number'){
        return "Invalid";
    }
    const fine = fare + fare * 0.2 + 30;
    return fine;
}



//Problem-02 : Clean & Capitalize Characters
function  onlyCharacter(str) {
    if(typeof str !=='string'){
        return "Invalid";
    }
    const removeSpace = str.split(' ').join('');
    const Result = removeSpace.toUpperCase();
    return Result;
}


//Problem-03 : FIFA Best Team Award 
function  bestTeam( player1, player2 ) {
    if(typeof player1 !== 'object'){
        return "Invalid";
    }
    else if(typeof player2 !== 'object'){
        return "Invalid";
    }
    const teamOne = player1.foul + player1.cardY + player1.cardR;
    const teamTwo =  player2.foul + player2.cardY + player2.cardR;
    if(teamOne < teamTwo ){
        return player1.name;
    }
    else if(teamOne === teamTwo){
        return "Tie";
    }
    else{
        return player2.name;
    }
 
}


//Problem-04: Same Same But Differen
function isSame(arr1, arr2) {
  if(!Array.isArray(arr1) || !Array.isArray(arr2)){
      return "Invalid";
  }
  if (arr1.length !== arr2.length) {
    return false;
  }
  for (let i = 0; i < arr1.length; i++) {
    if (arr1[i] !== arr2[i]) {
      return false;
    } 
  }
  return true;
}


//Problem-05: Exam Result Report Generator



function  resultReport( marks ) {
    if(!Array.isArray(marks)){
        return"Invalid";
    }
    let pass = [];
    let fail = [];
    for(let i = 0; i < marks.length; i++){
        if(marks[i] >= 40 ){
            pass.push(marks[i]);
        }
        else{
            fail.push(marks[i]);
        }
    }

    let score = 0;
    for (const mark of marks) {
        score = score + mark;
      
    }

    const len = marks.length;
    let scoreAvg ;
    if(marks.length > 0){
        scoreAvg = Math.round(score / len);
    }
    else{
        scoreAvg = 0;
    }

    const passSubjectCount = pass.length;
    const failSubjectCount = fail.length;
    const result = {
       finalScore: scoreAvg,
       pass: passSubjectCount,
       fail: failSubjectCount
    };
    return result;
}

