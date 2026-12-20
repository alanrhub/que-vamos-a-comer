const people:number = 2;
const total:number = 0;
const tip:number = 0;

export const splitEqual = function (total: number, people: number) {
    if (!(people > 0) || !(total > 0) || !Number.isInteger(people)) {
        return null;
    }
    else{
        return(total/people);
    }
}
