import axios, { AxiosResponse, AxiosError, AxiosInstance } from "axios";
import { ApiError } from "../errors/apiError";
const config = require("../config/config");
const getLogger = require("../utils/logger");

const logger = getLogger();

export class HttpClient {
    private axiosInstance: AxiosInstance;

    constructor(baseUrl?: string) {
        this.axiosInstance = axios.create({
            baseURL: baseUrl || config.apiBaseUrl,
            timeout: 10000,
            headers: {
                'Content-Type': 'application/json'
            }
        });
    }

    async get(path: string, id?: number): Promise<any> {
        try {
            const url = id ? `${path}/${id}` : path;
            const response: AxiosResponse = await this.axiosInstance.get(url);
            logger.info(`GET ${url} - Status: ${response.status}`);
            return response.data;
        } catch (err) {
            throw this.handleError(err);
        }
    }

    async post(path: string, body: any): Promise<any> {
        try {
            const response: AxiosResponse = await this.axiosInstance.post(path, body);
            logger.info(`POST ${path} - Status: ${response.status}`);
            return response.data;
        } catch (err) {
            throw this.handleError(err);
        }
    }

    async put(path: string, id: number, body: any): Promise<any> {
        try {
            const response: AxiosResponse = await this.axiosInstance.put(`${path}/${id}`, body);
            logger.info(`PUT ${path}/${id} - Status: ${response.status}`);
            return response.data;
        } catch (err) {
            throw this.handleError(err);
        }
    }

    async delete(path: string, id: number): Promise<any> {
        try {
            const response: AxiosResponse = await this.axiosInstance.delete(`${path}/${id}`);
            logger.info(`DELETE ${path}/${id} - Status: ${response.status}`);
            return response.data;
        } catch (err) {
            logger.error(`Error in DELETE ${path}/${id}: ${err}`);
            throw this.handleError(err);
        }
    }

    private handleError(err: any): ApiError {
        if (axios.isAxiosError(err)) {
            const axiosError = err as AxiosError;
            if (axiosError.response) {
                return new ApiError(
                    (axiosError.response.data as any)?.message || "API Error",
                    axiosError.response.status,
                    axiosError.response.data
                );
            } else if (axiosError.request) {
                return new ApiError("No response received from server");
            }
        }
        return new ApiError(err.message || "Network Error");
    }
}
