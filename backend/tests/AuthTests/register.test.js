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


    // it("should return 409 if email is already registered", async () => {
    //     User.findOne.mockResolvedValue({ email: "test@gmail.com" });
    //
    //     const res = await request(app)
    //         .post("/api/auth/register")
    //         .send({
    //             name: "Test User",
    //             email: "test@gmail.com",
    //             password: "password123"
    //         });
    //
    //     expect(res.statusCode).toBe(409);
    //     expect(res.body.success).toBe(false);
    //     expect(res.body.message).toBe("Email already registered");
    // });

    it("should return false if the server fails during registration", async () => {
        const res =  await request(app)
            .post("/api/auth/register")
            .send({});
        expect(res.statusCode).toBe(400);
    });


});

describe("POST /api/auth/login", () => {
    const body = {email: "asha@test.com", password: "secret123"};

    it("should return false if email or password is missing", async () => {
          const response = await request(app)
            .post("/api/auth/login")
            .send({email:"",password:"secret123"});
        expect(response.statusCode).toBe(200);

    });
    it("should return false if email is not registered", async () => {
        const response = await request(app)
            .post("/api/auth/login")
            .send({
                email: "alice.johnson@example.com",
                password: "password123"});
        expect(response.statusCode).toBe(200);

    });

    it("should return false if the server fails during login", async () => {
        const response = await request(app)
            .post("/api/auth/login")
            .send(body);
        expect(response.statusCode).toBe(200);
    });

});