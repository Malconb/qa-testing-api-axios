import getLogger from "../utils/logger";

// Initialize the logger with a name
const logger = getLogger();

// Now we can use the logger methods
logger.info('Este es un log de información.');
logger.warn('Este es un log de advertencia.');
logger.error('Este es un log de error.');