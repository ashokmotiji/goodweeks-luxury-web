import { apiPost, ApiError } from '@/services/api';
import type {
    LoginPhoneRequest,
    VerifyOtpRequest,
    RegisterEmailRequest,
    LogoutRequest,
    SendPhoneOtpRequest,
    VerifyProfileOtpRequest,
    AuthResponse,
    OtpResponse,
} from '@/features/auth/types/auth.types';

// ─── Error Handling ──────────────────────────────────────────────────────────

export class AuthApiError extends Error {
    status?: number;
    /** The full parsed response body from the server */
    serverBody?: any;
    /** Field-level errors from the server (e.g. { email: "already exists" }) */
    fieldErrors?: Record<string, string>;

    constructor(message: string, status?: number, serverBody?: any) {
        super(message);
        this.name = 'AuthApiError';
        this.status = status;
        this.serverBody = serverBody;

        // Try to extract field-level errors from common API patterns
        if (serverBody?.errors && typeof serverBody.errors === 'object') {
            this.fieldErrors = serverBody.errors;
        }
    }
}

/**
 * Wraps an API call with structured error handling.
 * Surfaces the ACTUAL server error message instead of generic status-based ones.
 */
async function authRequest<T>(endpoint: string, body: unknown): Promise<T> {
    try {
        return await apiPost<T>(endpoint, body);
    } catch (error: any) {
        if (error instanceof ApiError) {
            // Use the actual server message — ApiError.message already contains it
            const message = error.body?.message
                || error.body?.error
                || error.message
                || 'Something went wrong. Please try again.';

            throw new AuthApiError(message, error.status, error.body);
        }

        // Non-API errors (network failure, etc.)
        throw new AuthApiError(
            error?.message || 'Network error. Please check your connection.',
        );
    }
}

// ─── API Methods ─────────────────────────────────────────────────────────────

/** Step 1 of login: send OTP to phone */
export function loginWithPhone(data: LoginPhoneRequest): Promise<OtpResponse> {
    return authRequest<OtpResponse>('/auth/login/phone', data);
}

/** Step 2 of login: verify OTP */
export function verifyOtp(data: VerifyOtpRequest): Promise<AuthResponse> {
    return authRequest<AuthResponse>('/auth/verify-otp', data);
}

/** Register new user via email */
export function registerEmail(data: RegisterEmailRequest): Promise<AuthResponse> {
    return authRequest<AuthResponse>('/auth/register/email', data);
}

/** Logout — invalidate device token */
export function logoutUser(data: LogoutRequest): Promise<OtpResponse> {
    return authRequest<OtpResponse>('/auth/logout', data);
}

/** Send OTP for profile phone update */
export function sendPhoneOtp(data: SendPhoneOtpRequest): Promise<OtpResponse> {
    return authRequest<OtpResponse>('/auth/send-phone-otp', data);
}

/** Verify OTP for profile phone update */
export function verifyProfileOtp(data: VerifyProfileOtpRequest): Promise<AuthResponse> {
    return authRequest<AuthResponse>('/auth/verify-otp-for-profile-update', data);
}
