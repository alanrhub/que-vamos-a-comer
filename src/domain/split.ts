export const splitEqual = function (total: number, people: number): number | null {
    const isValidPeople = Number.isInteger(people) && people > 0;
    if(!isValidTotal(total) || !isValidPeople) {
        return null;
    }
    return total/people;  
}

export const withTip = function (total:number, tipPercent:number = 10): number | null {
    const isValidTip =  tipPercent >= 0 && Number.isInteger(tipPercent);
    if(!isValidTip || !isValidTotal(total)){
        return null;
    }
    return total+(total*(tipPercent/100));
}

function isValidTotal(total:number): boolean{
    return Number.isFinite(total) && total > 0;
}