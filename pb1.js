function totalFine( fare ) {
    if(fare <= 0 || typeof fare !== 'number'){
        return "Invalid";
    }
    const fine = fare + fare * 0.2 + 30;
    return fine;
}
const fine = totalFine (200);
console.log(fine)