import { apiGet, apiPut, ApiError } from '@/services/api';
import {
    ProfileApiResponse,
    AuthUser,
    mapProfileToUser
} from '@/features/auth/types/auth.types';

export class ProfileApiError extends Error {
    status?: number;
    serverBody?: any;
    fieldErrors?: Record<string, string>;

    constructor(message: string, status?: number, serverBody?: any) {
        super(message);
        this.name = 'ProfileApiError';
        this.status = status;
        this.serverBody = serverBody;

        if (serverBody?.errors && typeof serverBody.errors === 'object') {
            this.fieldErrors = serverBody.errors;
        }
    }
}

/**
 * Fetches the current user's profile
 */
export async function getProfile(): Promise<AuthUser> {
    try {
        const response = await apiGet<ProfileApiResponse>('/profile', { revalidate: false });
        return mapProfileToUser(response.data);
    } catch (error: any) {
        if (error instanceof ApiError) {
            const message = error.body?.message || error.message || 'Failed to fetch profile';
            throw new ProfileApiError(message, error.status, error.body);
        }
        throw new ProfileApiError(error?.message || 'Network error fetching profile');
    }
}

/**
 * Updates the user's profile
 */
export async function updateProfile(data: Partial<AuthUser>): Promise<AuthUser> {
    console.log("updateProfile", data);
    // Map snake_case to camelCase for the API
    const apiData = {
        firstName: data.first_name,
        lastName: data.last_name,
        profilePicture: data.profile_image_filename,
        dateOfBirth: data.date_of_birth,
        gender: data.gender,
        address: data.address,
        city: data.city,
        country: data.country,
        phone: data.phone,
        countryCode: data.country_code,
    };



    try {
        const response = await apiPut<ProfileApiResponse>('/profile', apiData);
        return mapProfileToUser(response.data);
    } catch (error: any) {
        if (error instanceof ApiError) {
            const message = error.body?.message || error.message || 'Failed to update profile';
            throw new ProfileApiError(message, error.status, error.body);
        }
        throw new ProfileApiError(error?.message || 'Network error updating profile');
    }
}
