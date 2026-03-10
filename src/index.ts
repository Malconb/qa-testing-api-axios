
import { ApiService } from "./services/apiService";
import { HttpClient } from "./services/httpClient";
const getLogger = require("./utils/logger");

const logger = getLogger();

async function main() {
    const start = Date.now();
    const http = new HttpClient();
    const api = new ApiService(http);

    try {
        logger.info("Starting API automation framework...");
        
        const jobData = await api.getJob(1);
        logger.info(`Job data: ${JSON.stringify(jobData)}`);
        console.log("Job data:", jobData);
        
    } catch (err) {
        console.error("Error:", err);
        logger.error(`Error: ${err}`);  
    }
    
    const end = Date.now();
    logger.info(`Execution time: ${end - start} ms`);
}

main();