import {expect, test} from 'vitest';
import {splitEqual, withTip} from './split.ts';

//Invalid cases for split function
test.each([
    {total: 0, people: 4},
    {total: -4, people: 4},
    {total: NaN, people: 4},
    {total: 500, people: 0},
    {total: 500, people: -1},
    {total: 500, people: NaN},
    {total: 500, people: 4.5},
    {total: Number("1e400"), people: 4}
    
])('splitEqual rejects total $total with $people people', ({total, people}) =>{
    expect(splitEqual(total, people)).toBeNull();
})

//Valid cases for split function
test.each([
    {total: 500.50, people: 4, splitTotal: 125.125},
    {total: 0.01, people: 4, splitTotal: 0.0025},
    {total: 1, people: 1, splitTotal: 1},
    {total: 450, people: 4, splitTotal: 112.5},    
])('splitEqual($total, $people) should be $splitTotal', ({total, people, splitTotal}) =>{
    expect(splitEqual(total, people)).toBe(splitTotal);
})

//Invalid cases for withTip function
test.each([
    {tipPercent: -1, total:300},
    {tipPercent: 5.50, total:300},
    {tipPercent: Number("1e400"), total:300},
    {tipPercent: NaN, total:300},
    {tipPercent: 50, total:0},
    {tipPercent: 50, total:-100},
    {tipPercent: 50, total:Number("1e400")},
    {tipPercent: 50, total:NaN}
])('withTip rejects tip $tipPercent with total $total', ({tipPercent, total}) =>{
    expect(withTip(total, tipPercent)).toBeNull();
})

//Valid cases for withTip function
test.each([
    {tipPercent: 20, total:100, totalWithTip:120},
    {tipPercent: 0, total:100, totalWithTip:100},
    {tipPercent: 200, total:100, totalWithTip:300},
    {total:100, totalWithTip:110},
])('total $total with $tipPercent% tip should be $totalWithTip', ({tipPercent, total, totalWithTip}) =>{
    expect(withTip(total, tipPercent)).toBe(totalWithTip);
})