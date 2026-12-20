import {expect, test} from 'vitest';
import {splitEqual} from './split.ts';

//Invalid cases
test.each([
    {total: 0, people: 4, splitTotal: null},
    {total: -4, people: 4, splitTotal: null},
    {total: NaN, people: 4, splitTotal: null},
    {total: 500, people: 0, splitTotal: null},
    {total: 500, people: -1, splitTotal: null},
    {total: 500, people: NaN, splitTotal: null},
    {total: 500, people: 4.5, splitTotal: null},
    {total: Number("1e400"), people: 4, splitTotal: null}
    
])('splitEqual rejects total $total with $people people', ({total, people, splitTotal}) =>{
    expect(splitEqual(total, people)).toBeNull();
})

//Valid cases
test.each([
    {total: 500.50, people: 4, splitTotal: 125.125},
    {total: 0.01, people: 4, splitTotal: 0.0025},
    {total: 1, people: 1, splitTotal: 1},
    {total: 450, people: 4, splitTotal: 112.5},    
])('expectedShare($total, $people) should be $splitTotal', ({total, people, splitTotal}) =>{
    expect(splitEqual(total, people)).toBe(splitTotal);
})