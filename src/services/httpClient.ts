import superagent from "superagent";
import { ApiError } from "../errors/apiErrors";
import { config } from "../config/config";
import getLogger from "../utils/logger";

const logger = getLogger();

export class HttpClient {
    constructor(
        private readonly baseUrl: string = config.apiBaseUrl,
    ) {}
    private url(path: string) {
        return `${this.baseUrl}${path}`;
    }

    async get(path: string, id: number) {
        try {
            const res = await superagent.get(`${this.url(path)}/${id}`);

            return res.body;
        } catch (err) {
            throw this.handleError(err);
        }
    }

    async post(path: string, body: any): Promise<any> {
        try {
            const res = await superagent.post(this.url(path)).send(body);

            return res.body;
        } catch (err) {
            throw this.handleError(err);
        }
    }

    async delete(path: string, id: number) {
        try {
            const res = await superagent.del(`${this.url(path)}/${id}`);
            logger.info(`Response from /job: ${res.statusCode}`);

            return res.body;
        } catch (err) {
            logger.error(`Error: ${err}`);
            throw this.handleError(err);
        }
    }


    private handleError(err: any) {
        if (err.response) {
            return new ApiError(
                err.response.body?.message || "API Error",
                err.response.status,
                err.response.body
            );
        }

        return new ApiError(
            err.message || "Network Error"
        );
    }
}