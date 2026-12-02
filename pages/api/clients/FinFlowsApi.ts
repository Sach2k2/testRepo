
import { APIRequestContext, APIResponse } from '@playwright/test';

import { ApiEndpoints } from '../endpoints/ApiEndpoints';

import {
    SendOtpRequest,
    VerifyOtpRequest,
    EligibilityRequest
} from '../types/FinFlowsTypes';

import { Logger } from '../../../utils/Logger';

export class FinFlowsApi {

    constructor(
        private request: APIRequestContext
    ) {}

    async sendOtp(data: SendOtpRequest): Promise<APIResponse> {

        Logger.info('Sending OTP request');

        const response = await this.request.post(
            ApiEndpoints.sendOtp,
            {
                data,
                headers: {
                    accept: '*/*',
                    'content-type': 'application/json',
                    origin: 'https://finflowloans.ai.studio',
                    referer: 'https://finflowloans.ai.studio/'
                }
            }
        );

        Logger.info(`Send OTP status: ${response.status()}`);

        return response;
    }

    async verifyOtp(data: VerifyOtpRequest): Promise<APIResponse> {

        Logger.info('Verifying OTP');

        const response = await this.request.post(
            ApiEndpoints.verifyOtp,
            {
                data,
                headers: {
                    accept: '*/*',
                    'content-type': 'application/json',
                    origin: 'https://finflowloans.ai.studio',
                    referer: 'https://finflowloans.ai.studio/'
                }
            }
        );

        Logger.info(`Verify OTP status: ${response.status()}`);

        return response;
    }

    async checkEligibility(
        data: EligibilityRequest
    ): Promise<APIResponse> {

        Logger.info('Submitting eligibility request');

        const response = await this.request.post(
            ApiEndpoints.checkEligibility,
            {
                data,
                headers: {
                    accept: '*/*',
                    'content-type': 'application/json',
                    origin: 'https://finflowloans.ai.studio',
                    referer: 'https://finflowloans.ai.studio/eligibility'
                }
            }
        );

        Logger.info(
            `Eligibility API status: ${response.status()}`
        );

        return response;
    }
}
