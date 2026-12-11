import {add, register} from "../controllers/AuthControllers";
// import * as test from "node:test";
import {describe, expect, test} from '@jest/globals';

test("returns hello",()=>{
    expect(register()).toBe("hello");
})

test("1 + 2 must be 3",()=>{
    expect(add(1,2)).toBe(3);
})