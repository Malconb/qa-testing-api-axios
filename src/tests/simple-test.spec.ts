import { describe, it, expect, beforeEach } from "vitest";
import nock from "nock";

describe("Simple API Tests", () => {
    beforeEach(() => {
        nock.cleanAll();
    });

    it("should mock a simple GET request", async () => {
        const mockResponse = { message: "Hello World" };
        
        nock("http://localhost:9091")
            .get("/test")
            .reply(200, mockResponse);

        const axios = require("axios");
        const response = await axios.get("http://localhost:9091/test");
        
        expect(response.data).toEqual(mockResponse);
    });
});
