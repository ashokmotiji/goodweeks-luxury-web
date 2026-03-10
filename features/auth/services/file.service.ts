import { apiPost } from '@/services/api';

interface PresignedUrlResponse {
    success: boolean;
    message: string;
    data: {
        filename: string;
        presignedUrl: string;
    };
}

export interface UploadProfileImageResult {
    filename: string;
    presignedUrl: string;
}

/**
 * Uploads a profile image following the two-step S3 presigned URL flow.
 * 1. POST /api/files/single to get presigned URL.
 * 2. PUT file to S3 presigned URL.
 * 
 * @returns The filename and presignedUrl to be used for display and saving.
 */
export async function uploadProfileImage(file: File): Promise<UploadProfileImageResult> {
    try {
        // Step 1: Get presigned URL and provide the file payload
        const formData = new FormData();
        formData.append('file', file);

        const response = await apiPost<PresignedUrlResponse>('/files/single', formData);


        if (!response.success) {
            throw new Error(response.message || 'Failed to get upload URL');
        }

        // Return both filename and presignedUrl from the upload response
        return {
            filename: response.data.filename,
            presignedUrl: response.data.presignedUrl,
        };

    } catch (error: any) {
        console.error('[Upload Error]', error);
        throw new Error(error.message || 'Error during file upload');
    }
}
