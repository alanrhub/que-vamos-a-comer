export const splitEqual = function (total: number, people: number): number | null {
    const isValidTotal = Number.isFinite(total) && total > 0;
    const isValidPeople = Number.isInteger(people) && people > 0;
    if (!isValidTotal || !isValidPeople) {
        return null;
    }
    return total/people;
    
}
