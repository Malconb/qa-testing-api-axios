const fs = require('fs');
const path = require('path');

interface Logger {
    info: (msg: string) => void;
    warn: (msg: string) => void;
    error: (msg: string) => void;
    debug: (msg: string) => void;
}

const LOG_DIR = path.resolve(process.cwd(), 'logs');

if (!fs.existsSync(LOG_DIR)) {
    fs.mkdirSync(LOG_DIR);
}

const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
const logFilePath = path.join(LOG_DIR, `${timestamp}.log`);
const logStream = fs.createWriteStream(logFilePath, { flags: 'a' });

function getCallerFile(): string {
    const err = new Error();
    const stackLines = (err.stack || '').split('\n');
    const callerLine = stackLines[4] || '';
    const match = callerLine.match(/\((.*):\d+:\d+\)/);

    if (!match?.[1]) return 'unknown';

    const fullPath = match[1];
    return path.basename(fullPath, path.extname(fullPath));
}

type LogLevel = 'INFO' | 'WARN' | 'ERROR' | 'DEBUG';

function write(level: LogLevel, message: string): void {
    const caller = getCallerFile();
    const time = new Date().toISOString();
    const line = `[${time}] [${level}] [${caller}] ${message}\n`;
    logStream.write(line);
    console.log(line.trim());
}

module.exports = function getLogger(): Logger {
    return {
        info: (msg: string): void => write('INFO', msg),
        warn: (msg: string): void => write('WARN', msg),
        error: (msg: string): void => write('ERROR', msg),
        debug: (msg: string): void => write('DEBUG', msg),
    };
};
