// import {add, register} from "../controllers/AuthControllers";
// // import * as test from "node:test";
// import {describe, expect, test} from '@jest/globals';

// test("returns hello",()=>{
//     expect(register()).toBe("hello");
// })

// test("1 + 2 must be 3",()=>{
//     expect(add(1,2)).toBe(3);
// })


const request = require("supertest");
const app = require("../app");

describe("POST /api/auth/register", () => {

  it("should register a user successfully", async () => {

    const userData = {
      name: "John",
      email: "john@example.com",
      password: "Password123",
      category: "user"
    };

    const response = await request(app)
      .post("/api/auth/register")
      .send(userData);

    expect(response.statusCode).toBe(200);

    expect(response.body).toHaveProperty("message");

  });

});
