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

const team = bestTeam(
{ name: "Brazil", foul: 14, cardY: 1, cardR: 0 },
{ name: "Argentina", foul: 7, cardY: 0, cardR: 0 }
)
console.log(team)