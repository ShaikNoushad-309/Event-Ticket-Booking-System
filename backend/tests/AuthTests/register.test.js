// import {add, register} from "../controllers/AuthControllers";
// // import * as test from "node:test";
// import {describe, expect, test} from '@jest/globals';

// test("returns hello",()=>{
//     expect(register()).toBe("hello");
// })

// test("1 + 2 must be 3",()=>{
//     expect(add(1,2)).toBe(3);
// })


import supertest from 'supertest';
import request from 'supertest';
import app from '../../app.js';
import {describe, expect, it} from '@jest/globals';


describe("POST /api/auth/register", () => {

    const body = { name: "Asha", email: "asha@test.com", password: "secret123" };

  it("should return false if any fields are missing", async () => {
    const userData = {
          name: "",
          email: "john@example.com",
          password: "Password123",
          category: "user"
        };

      const response = await request(app)
        .post("/api/auth/register")
        .send(userData);

      expect(response.statusCode).toBe(400);

      expect(response.body).toHaveProperty("message");

  });

    it("should return false if email format is invalid", async () => {
        const res =  await request(app)
            .post("/api/auth/register")
            .send({ ...body, email: "asha" });
        expect(res.statusCode).toBe(400);
    });

    it("should return false if password is shorter than 8 characters", async () => {
        const res =  await request(app)
            .post("/api/auth/register")
            .send({ ...body, password: "abc" } );
        expect(res.statusCode).toBe(400);
    });

    it("should return false if email is already registered", async () => {
        // User.findOne.mockResolvedValue(user);
        // await register({ body }, res);
        // expectFail(res, 409);

        const res =  await request(app)
            .post("/api/auth/register")
            .send(body);
        expect(res.statusCode).toBe(400);


    });

    it("should return false if the server fails during registration", async () => {
        const res =  await request(app)
            .post("/api/auth/register")
            .send({});
        expect(res.statusCode).toBe(400);
    });

  // it("should register a user successfully", async () => {
  //
  //   const userData = {
  //     name: "John",
  //     email: "john@example.com",
  //     password: "Password123",
  //     category: "user"
  //   };
  //
  //   const response = await request(app)
  //     .post("/api/auth/register")
  //     .send(userData);
  //
  //   expect(response.statusCode).toBe(200);
  //
  //   expect(response.body).toHaveProperty("message");
  //
  // });

});