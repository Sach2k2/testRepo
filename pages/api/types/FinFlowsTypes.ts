export type SendOtpRequest = {
    mobile: string;
};

export type VerifyOtpRequest = {
    otp: string;
    mobile: string;
};

export type EligibilityRequest = {
    pan: string;
    dob: string;
};