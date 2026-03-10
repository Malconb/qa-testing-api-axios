import { HttpClient } from "./httpClient";
const getLogger = require("../utils/logger");

const logger = getLogger();

export class ApiService {
    constructor(
        private readonly http: HttpClient
    ) {}

    async getJob(id: number = 1) {
        logger.debug(`Fetching job with ID: ${id}`);
        return this.http.get("/job", id);
    }

    async createJob(jobData: any) {
        logger.debug(`Creating new job with data: ${JSON.stringify(jobData)}`);
        return this.http.post("/job", jobData);
    }

    async updateJob(id: number, jobData: any) {
        logger.debug(`Updating job ${id} with data: ${JSON.stringify(jobData)}`);
        return this.http.put("/job", id, jobData);
    }

    async deleteJob(id: number) {
        logger.debug(`Deleting job with ID: ${id}`);
        return this.http.delete("/job", id);
    }

    async getAllJobs() {
        logger.debug("Fetching all jobs");
        return this.http.get("/jobs");
    }
}
