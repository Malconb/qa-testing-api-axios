import { describe, it, expect, beforeEach } from "vitest";
import nock from "nock";

import { HttpClient } from "../services/httpClient";
import { ApiService } from "../services/apiService";
const { config } = require("../config/config");

describe("API Service Tests", () => {
    beforeEach(() => {
        nock.cleanAll();
    });

    it("should get job by ID", async () => {
        const mockResponse = { id: 1, title: "Test Job", status: "active" };
        const jobId = 1;

        nock(config.apiBaseUrl).get(`/job/${jobId}`).reply(200, mockResponse);

        const http = new HttpClient();
        const api = new ApiService(http);

        const result = await api.getJob(jobId);

        expect(result).toEqual(mockResponse);
    });

    it("should create a new job", async () => {
        const jobData = {
            title: "New Job",
            description: "Test description"
        };
        const mockResponse = { id: 2, ...jobData };

        nock(config.apiBaseUrl).post("/job", jobData).reply(201, mockResponse);

        const http = new HttpClient();
        const api = new ApiService(http);

        const result = await api.createJob(jobData);

        expect(result).toEqual(mockResponse);
    });

    it("should delete a job", async () => {
        const jobId = 1;
        const mockResponse = { message: "Job deleted successfully" };

        nock(config.apiBaseUrl).delete(`/job/${jobId}`).reply(200, mockResponse);

        const http = new HttpClient();
        const api = new ApiService(http);

        const result = await api.deleteJob(jobId);

        expect(result).toEqual(mockResponse);
    });
});
