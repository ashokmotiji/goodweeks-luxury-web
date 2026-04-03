// ─── Auth API Request Types ──────────────────────────────────────────────────

export interface LoginPhoneRequest {
    phone: string;
    countryCode: string;
}

export interface VerifyOtpRequest {
    phone: string;
    countryCode: string;
    otp: string;
    device_token: string;
    device_type: 'ios' | 'android' | 'web';
    device: 'web';
}

export interface RegisterEmailRequest {
    email: string;
    firstName: string;
    lastName: string;
    phone: string;
    countryCode: string;
    country: string;
    device_token: string;
    device_type: 'ios' | 'android' | 'web';
    device: 'web';
}

export interface SendPhoneOtpRequest {
    phone: string;
    countryCode: string;
}

export interface VerifyProfileOtpRequest {
    phone: string;
    countryCode: string;
    otp: string;
    device_token: string;
    device_type: 'ios' | 'android' | 'web';
}

export interface LogoutRequest {
    device_token: string;
}

// ─── Auth API Response Types ─────────────────────────────────────────────────

export interface AuthUser {
    uuid: string;
    email: string;
    first_name: string;
    last_name: string;
    phone: string;
    countryCode: string;
    role: string;
    profile_image: string | null;
    profile_image_filename: string | null;
    date_of_birth: string | null;
    gender: string | null;
    address: string | null;
    city: string | null;
    country: string;
    tbo_country_code: string;
    is_email_verified?: boolean;
    is_phone_verified?: boolean;
}

export interface ProfileResponseData {
    uuid: string;
    email: string;
    firstName: string;
    lastName: string;
    phone: string;
    countryCode: string;
    profileImage: string | null;
    profileImageFilename: string | null;
    dateOfBirth: string | null;
    gender: string | null;
    address: string | null;
    city: string | null;
    country: string;
    tboCountryCode: string;
    isEmailVerified: boolean;
    isPhoneVerified: boolean;
    createdAt?: string;
    updatedAt?: string;
}

export interface ProfileApiResponse {
    success: boolean;
    message: string;
    data: ProfileResponseData;
}

/**
 * Maps API's camelCase profile data to our internal snake_case AuthUser
 */
export function mapProfileToUser(data: ProfileResponseData): AuthUser {
    return {
        uuid: data.uuid,
        email: data.email,
        first_name: data.firstName,
        last_name: data.lastName,
        phone: data.phone,
        countryCode: data.countryCode,
        role: 'user', // Default role if not provided
        profile_image: data.profileImage,
        profile_image_filename: data.profileImageFilename,
        date_of_birth: data.dateOfBirth,
        gender: data.gender,
        address: data.address,
        city: data.city,
        country: data.country,
        tbo_country_code: data.tboCountryCode,
        is_email_verified: data.isEmailVerified,
        is_phone_verified: data.isPhoneVerified,
    };
}


export interface AuthResponse {
    success: boolean;
    message: string;
    data: {
        user: AuthUser;
        token: string;
    };
}

export interface OtpResponse {
    success: boolean;
    message: string;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

/**
 * Splits a full phone value like "+919876543210" into:
 *   { phone: "9876543210", countryCode: "+91" }
 *
 * Handles common formats:  +919876..., 919876..., 9876...
 */
export function parsePhoneValue(fullPhone: string): { phone: string; countryCode: string } {
    // Ensure it starts with +
    const normalized = fullPhone.startsWith('+') ? fullPhone : `+${fullPhone}`;

    // Country codes are 1-4 digits. We rely on the most common pattern:
    //   +1XXXXXXXXXX  (US/CA - 1 digit)
    //   +44XXXXXXXXXX (UK - 2 digits)
    //   +91XXXXXXXXXX (India - 2 digits)
    //   +971... (UAE - 3 digits)
    // Best approach: try 1-4 digit prefixes and pick the one that leaves a plausible national number

    // Simple heuristic: country code mapping from dial code length
    if (normalized.startsWith('+1') && normalized.length >= 12) {
        return { phone: normalized.slice(2), countryCode: '+1' };
    }

    // Try 4-digit, 3-digit, 2-digit country codes
    for (const len of [4, 3, 2]) {
        const code = normalized.slice(0, len + 1); // +1 for the '+' sign
        const number = normalized.slice(len + 1);
        if (number.length >= 6) {
            return { phone: number, countryCode: code };
        }
    }

    // Fallback: assume +91 India format
    return { phone: normalized.slice(3), countryCode: normalized.slice(0, 3) };
}
