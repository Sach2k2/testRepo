// import fs from 'fs';
// import path from 'path';

// export class Logger {

//     private static logDir = path.resolve('logs');

//     private static logFile = path.join(
//         Logger.logDir,
//         'execution.log'
//     );

//     private static initialize(): void {

//         if (!fs.existsSync(Logger.logDir)) {
//             fs.mkdirSync(Logger.logDir, { recursive: true });
//         }

//     }

//     private static write(
//         level: string,
//         message: string
//     ): void {

//         Logger.initialize();

//         const timestamp = new Date().toISOString();

//         const logMessage =
//             `[${timestamp}] [${level}] ${message}`;

//         console.log(logMessage);

//         fs.appendFileSync(
//             Logger.logFile,
//             logMessage + '\n'
//         );

//     }

//     static info(message: string): void {
//         Logger.write('INFO', message);
//     }

//     static warn(message: string): void {
//         Logger.write('WARN', message);
//     }

//     static error(message: string): void {
//         Logger.write('ERROR', message);
//     }

//     static debug(message: string): void {
//         Logger.write('DEBUG', message);
//     }

// }

import log4js from './logger.config';

export const Logger = log4js.getLogger('PlaywrightFramework');