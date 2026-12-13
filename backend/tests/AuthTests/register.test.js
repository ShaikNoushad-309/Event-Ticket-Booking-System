import request from "supertest";
import bcrypt from "bcryptjs";
import { beforeEach, describe, expect, it, jest } from "@jest/globals";
import app from "../../app.js";
import User, { mockSave } from "../../models/User.js";

jest.mock("../../models/User.js", () => ({
  __esModule: true,
  mockSave: jest.fn(),
  default: Object.assign(
    jest.fn(function User(data) {
      Object.assign(this, data);
      this._id = "507f1f77bcf86cd799439011";
      this.save = jest.requireMock("../../models/User.js").mockSave;
    }),
    {
      findOne: jest.fn(),
      findById: jest.fn(),
    },
  ),
}));

describe("POST /api/auth/register", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    User.findOne.mockResolvedValue(null);
    mockSave.mockResolvedValue(undefined);
  });

  it("rejects missing fields", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .send({ name: "Test User", email: "test@example.com" });

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
  });

  it("rejects invalid email addresses", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .send({ name: "Test User", email: "invalid", password: "password123", role: "user" });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Invalid email format");
  });

  it("rejects passwords shorter than eight characters", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .send({ name: "Test User", email: "test@example.com", password: "short", role: "user" });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Password must be at least 8 characters");
  });

  it("rejects an existing email", async () => {
    User.findOne.mockResolvedValue({ _id: "existing-user" });

    const response = await request(app)
      .post("/api/auth/register")
      .send({ name: "Test User", email: "test@example.com", password: "password123", role: "user" });

    expect(response.status).toBe(409);
    expect(response.body.message).toBe("Email already registered");
  });

  it("creates a user with a hashed password", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .send({ name: "Test User", email: "Test@Example.com", password: "password123", role: "user" });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.headers["set-cookie"][0]).toContain("token=");

    const savedUser = User.mock.instances[0];
    expect(savedUser.email).toBe("test@example.com");
    expect(savedUser.password).not.toBe("password123");
    await expect(bcrypt.compare("password123", savedUser.password)).resolves.toBe(true);
  });
});

describe("POST /api/auth/login", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("rejects missing credentials", async () => {
    const response = await request(app)
      .post("/api/auth/login")
      .send({ email: "test@example.com" });

    expect(response.status).toBe(400);
  });

  it("rejects an unknown email", async () => {
    User.findOne.mockReturnValue({
      select: jest.fn().mockResolvedValue(null),
    });

    const response = await request(app)
      .post("/api/auth/login")
      .send({ email: "missing@example.com", password: "password123" });

    expect(response.status).toBe(401);
    expect(response.body.message).toBe("Invalid email or password");
  });

  it("logs in a user with the correct password", async () => {
    User.findOne.mockReturnValue({
      select: jest.fn().mockResolvedValue({
        _id: "507f1f77bcf86cd799439011",
        password: await bcrypt.hash("password123", 12),
      }),
    });

    const response = await request(app)
      .post("/api/auth/login")
      .send({ email: "Test@Example.com", password: "password123" });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.headers["set-cookie"][0]).toContain("token=");
  });
});
