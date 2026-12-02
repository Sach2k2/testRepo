
import {
    test,
    expect,
    request as playwrightRequest
} from '@playwright/test';

import { FinFlowsApi } from '../../pages/api/clients/FinFlowsApiResponse';

import { Logger } from '../../utils/Logger';

import fs from 'node:fs/promises';
import path from 'node:path';

// JSON response file location
const responseFile = path.join(
    process.cwd(),
    'test-data',
    'api',
    'verify-otp-response.json'
);

test.describe('FinFlows Sequential API Automation', () => {

    // Execute tests sequentially
    test.describe.configure({ mode: 'serial' });

    const baseURL = process.env.API_BASE_URL!;
    const mobile = process.env.MOBILE_NUMBER!;
    const otp = process.env.OTP!;

    const gaesaCookie = process.env.GAESA_COOKIE!;
    const testEmail = process.env.FINFLOW_TEST_EMAIL!;
    const testSecret = process.env.FINFLOW_TEST_SECRET!;

    // Create API context
    async function createApiContext() {

        const cookieHeader = [
            `GAESA=${gaesaCookie}`,
            `finflow_test_email=${encodeURIComponent(testEmail)}`,
            `finflow_test_secret=${testSecret}`
        ].join('; ');

        return await playwrightRequest.newContext({
            baseURL,
            extraHTTPHeaders: {
                accept: '*/*',
                'content-type': 'application/json',
                cookie: cookieHeader
            }
        });
    }

    // Validate mandatory environment variables
    test.beforeAll(async () => {

        expect(baseURL).toBeTruthy();
        expect(mobile).toBeTruthy();
        expect(otp).toBeTruthy();
        expect(gaesaCookie).toBeTruthy();
        expect(testEmail).toBeTruthy();
        expect(testSecret).toBeTruthy();

        await fs.mkdir(path.dirname(responseFile), {
            recursive: true
        });

        await fs.writeFile(
            responseFile,
            '{}',
            'utf-8'
        );

        Logger.info('Old API response data cleared');

    });


    test('API-01: Send OTP', async () => {

        const apiContext = await createApiContext();

        try {

            const finFlowsApi = new FinFlowsApi(apiContext);

            Logger.info('STEP 1: SEND OTP');

            const sendOtpResponse =
                await finFlowsApi.sendOtp({
                    mobile
                });

            expect(
                sendOtpResponse.ok(),
                `Send OTP failed: ${sendOtpResponse.status()}`
            ).toBeTruthy();

            const sendOtpBody =
                await sendOtpResponse.json();

            expect(sendOtpBody.success).toBeTruthy();

            Logger.info('OTP send request completed');

            console.log('Send OTP response:', sendOtpBody);

        } finally {

            await apiContext.dispose();

        }

    });


    test('API-02: Verify OTP and Save Response', async () => {

        const apiContext = await createApiContext();

        try {

            const finFlowsApi = new FinFlowsApi(apiContext);

            Logger.info('STEP 2: VERIFY OTP');

            const verifyOtpResponse =
                await finFlowsApi.verifyOtp({
                    otp,
                    mobile
                });

            expect(
                verifyOtpResponse.ok(),
                `OTP verification failed: ${verifyOtpResponse.status()}`
            ).toBeTruthy();

            const verifyOtpBody =
                await verifyOtpResponse.json();

            expect(verifyOtpBody.success).toBeTruthy();

            expect(
                verifyOtpBody.accessToken,
                'Access token missing in Verify OTP response'
            ).toBeTruthy();

            Logger.info('OTP verification completed');

            // Save complete response into JSON file
            await fs.writeFile(
                responseFile,
                JSON.stringify(verifyOtpBody),
                'utf-8'
            );

            Logger.info('Verify OTP response saved to JSON file');

            // Avoid printing sensitive access token
            console.log('Verify OTP response:', {
                success: verifyOtpBody.success,
                mobile: verifyOtpBody.mobile,
                sessionId: verifyOtpBody.sessionId,
                accessToken: '[MASKED]',
                message: verifyOtpBody.message
            });

        } finally {

            await apiContext.dispose();

        }

    });


    test('API-03: Check Eligibility using Saved Token', async () => {

        const apiContext = await createApiContext();

        try {

            const finFlowsApi = new FinFlowsApi(apiContext);

            Logger.info('STEP 3: CHECK ELIGIBILITY');

            // Read Verify OTP response from JSON file
            const responseData = JSON.parse(
                await fs.readFile(responseFile, 'utf-8')
            );

            // Extract access token
            const accessToken = responseData.accessToken;

            expect(
                accessToken,
                'Access token not found in saved JSON response'
            ).toBeTruthy();

            Logger.info('Access token retrieved from JSON file');

            const eligibilityResponse =
                await finFlowsApi.checkEligibility(
                    {
                        pan: 'ABCDE1234F',
                        dob: '01/01/2000'
                    },
                    accessToken
                );

            expect(
                eligibilityResponse.ok(),
                `Eligibility API failed: ${eligibilityResponse.status()}`
            ).toBeTruthy();

            const eligibilityBody =
                await eligibilityResponse.json();

            expect(eligibilityBody.success).toBeTruthy();

            Logger.info('Eligibility check completed');

            console.log(
                'Eligibility response:',
                eligibilityBody
            );

        } finally {

            await apiContext.dispose();

        }

    });

});
