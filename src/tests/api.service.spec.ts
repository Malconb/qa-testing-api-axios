import { describe, it, expect, beforeEach } from "vitest";
import nock from "nock";

import { HttpClient } from "../services/httpClient.js";
import { ApiService } from "../services/api.service.js";
import { config } from "../config/config.js";

describe("API /job", () => {
    beforeEach(() => {
        nock.cleanAll();
    });

    it("should return data from /job", async () => {
        const mockResponse = { status: "running", id:123};

        nock(config.apiBaseUrl).get("/job").reply(200, mockResponse);

        const http = new HttpClient();
        const api = new ApiService(http);

        const result = await api.getJob();

        expect(result).toEqual(mockResponse)

    }
)
})