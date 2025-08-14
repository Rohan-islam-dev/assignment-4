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



const result = resultReport(
  [99, 87, 67, 12 ,87]
);
console.log(result);