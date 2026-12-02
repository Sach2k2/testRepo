import * as log4js from 'log4js';
import path from 'path';
import fs from 'fs';

const logDir = path.resolve(process.cwd(), 'logs');

fs.mkdirSync(logDir, { recursive: true });

const logLevel = process.env.LOG_LEVEL || 'ERROR';

log4js.configure({
    appenders: {
        console: {
            type: 'console',
            layout: {
                type: 'basic'
            }
        },

        file: {
            type: 'file',
            filename: path.join(logDir, 'automation.log'),
            layout: {
                type: 'basic'
            }
        }
    },

    categories: {
        default: {
            appenders: ['console', 'file'],
            level: logLevel
        }
    }
});

export default log4js;