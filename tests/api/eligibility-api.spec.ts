
import {
    test,
    expect,
    request as playwrightRequest
} from '@playwright/test';

import { FinFlowsApi } from '../../../Playwright-Practice/pages/api/clients/FinFlowsApi';

import { Logger } from '../../utils/Logger';

test.describe('FinFlows Sequential API Automation', () => {

    test('Send OTP -> Verify OTP -> Check Eligibility', async () => {

        const baseURL = process.env.API_BASE_URL!;
        const mobile = process.env.MOBILE_NUMBER!;
        const otp = process.env.OTP!;

        const gaesaCookie = process.env.GAESA_COOKIE!;
        const testEmail = process.env.FINFLOW_TEST_EMAIL!;
        const testSecret = process.env.FINFLOW_TEST_SECRET!;

        // Validate mandatory environment variables
        expect(baseURL).toBeTruthy();
        expect(mobile).toBeTruthy();
        expect(otp).toBeTruthy();
        expect(gaesaCookie).toBeTruthy();
        expect(testEmail).toBeTruthy();
        expect(testSecret).toBeTruthy();

        const cookieHeader = [
            `GAESA=${gaesaCookie}`,
            `finflow_test_email=${encodeURIComponent(testEmail)}`,
            `finflow_test_secret=${testSecret}`
        ].join('; ');

        
        const apiContext = await playwrightRequest.newContext({
            baseURL,
            extraHTTPHeaders: {
                accept: '*/*',
                'content-type': 'application/json',
                cookie: cookieHeader
            }
        });

        try {

            const finFlowsApi = new FinFlowsApi(apiContext);

            // STEP 1: SEND OTP
            Logger.info('STEP 1: Send OTP');

            const sendOtpResponse = await finFlowsApi.sendOtp({
                mobile
            });

            expect(
                sendOtpResponse.ok(),
                `Send OTP failed: ${sendOtpResponse.status()}`
            ).toBeTruthy();

            const sendOtpBody = await sendOtpResponse.json();

            Logger.info('OTP send request completed');

            console.log('Send OTP response:', sendOtpBody);

            // STEP 2: VERIFY OTP
            Logger.info('STEP 2: Verify OTP');

            const verifyOtpResponse = await finFlowsApi.verifyOtp({
                otp,
                mobile
            });

            expect(
                verifyOtpResponse.ok(),
                `OTP verification failed: ${verifyOtpResponse.status()}`
            ).toBeTruthy();

            const verifyOtpBody = await verifyOtpResponse.json();

            Logger.info('OTP verification completed');

            console.log('Verify OTP response:', verifyOtpBody);

            // STEP 3: CHECK ELIGIBILITY
            Logger.info('STEP 3: Check Eligibility');

            const eligibilityResponse =
                await finFlowsApi.checkEligibility({
                    pan: 'ABCDE1234F',
                    dob: '01/01/2000'
                });

            expect(
                eligibilityResponse.ok(),
                `Eligibility API failed: ${eligibilityResponse.status()}`
            ).toBeTruthy();

            const eligibilityBody = await eligibilityResponse.json();

            Logger.info('Eligibility check completed');

            console.log('Eligibility response:', eligibilityBody);

        } finally {
            await apiContext.dispose();

        }

    });

});
