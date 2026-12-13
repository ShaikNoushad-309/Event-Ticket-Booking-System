import request from 'supertest';
import app from '../../app.js';
import { describe, expect, it } from '@jest/globals';

describe("GET /", () => {
  it("returns the API status", async () => {
    const response = await request(app).get("/");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      success: true,
      message: "EventBook API is running",
    });
  });
});