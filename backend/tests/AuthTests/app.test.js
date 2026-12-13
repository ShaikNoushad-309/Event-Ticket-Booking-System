import request from 'supertest';
import app from '../../app.js';
import {describe, expect, test} from '@jest/globals';
import {json} from "express";

describe("GET /", () => {

    it("should return 200", async () => {

        const response = await request(app).get("/");

        console.log(response._body);
        expect(response.status).toBe(200);
    });

});