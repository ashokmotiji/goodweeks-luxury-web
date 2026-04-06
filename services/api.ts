import { config } from '@/lib/config';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

/** Extra Next.js caching options — only meaningful for GET requests. */
interface GetOptions extends RequestInit {
    /**
     * Next.js revalidation in seconds (ISR).
     * - `number`  → ISR, revalidate every N seconds.
     * - `false`   → SSR, no-store (always fresh).
     * - omitted   → Next.js default caching behaviour.
     */
    revalidate?: number | false;
}

/** Options for mutation requests (POST / PUT / PATCH / DELETE). */
type MutationOptions = Omit<RequestInit, 'method' | 'body'>;

// ---------------------------------------------------------------------------
// Error class — carries the full server response
// ---------------------------------------------------------------------------

export class ApiError extends Error {
    /** HTTP status code (e.g. 400, 401, 500) */
    status: number;
    /** HTTP status text (e.g. "Bad Request") */
    statusText: string;
    /** Parsed response body — the ACTUAL error payload from the server */
    body: any;

    constructor(status: number, statusText: string, body: any) {
        // Use server message if available, otherwise fall back to status text
        const serverMessage = body?.message || body?.error || statusText;
        super(serverMessage);
        this.name = 'ApiError';
        this.status = status;
        this.statusText = statusText;
        this.body = body;
    }
}

// ---------------------------------------------------------------------------
// Core
// ---------------------------------------------------------------------------

async function request<T>(
    method: string,
    endpoint: string,
    body?: unknown,
    options: RequestInit = {},
    revalidate?: number | false
): Promise<T> {
    const url = `${config.apiUrl}${endpoint}`;
    const { next: _next, ...restOptions } = options as RequestInit & { next?: unknown };

    // Auto-inject auth token if available (read directly from localStorage to avoid circular deps)
    let authHeader: Record<string, string> = {};
    if (typeof window !== 'undefined') {
        try {
            const stored = localStorage.getItem('goodweeks-auth');
            if (stored) {
                const { state } = JSON.parse(stored);
                if (state?.token) {
                    authHeader = { Authorization: `Bearer ${state.token}` };
                }
            }
        } catch {
            // Storage not available or malformed — skip
        }
    }

    const headers: Record<string, string> = {
        ...authHeader,
        ...(restOptions.headers as Record<string, string>),
    };

    let requestBody: BodyInit | null | undefined = undefined;

    if (body instanceof FormData) {
        requestBody = body;
        // Do NOT set Content-Type for FormData, browser needs to set boundary
    } else if (body !== undefined) {
        headers['Content-Type'] = 'application/json';
        requestBody = JSON.stringify(body);
    }

    const nextOptions: RequestInit = {
        method,
        ...restOptions,
        headers,
        body: requestBody,
    };



    if (revalidate === false) {
        nextOptions.cache = 'no-store';
    } else if (typeof revalidate === 'number') {
        nextOptions.next = { revalidate };
    }

    const response = await fetch(url, nextOptions as RequestInit);

    if (!response.ok) {
        // Read the FULL error response body
        let errorBody: any;
        try {
            errorBody = await response.json();
        } catch {
            // Response isn't JSON — read as plain text
            try {
                errorBody = { message: await response.text() };
            } catch {
                errorBody = { message: response.statusText };
            }
        }

        console.error(
            `[API Error] ${method} ${url}`,
            `\n  Status: ${response.status} ${response.statusText}`,
            `\n  Body:`, errorBody,
        );

        throw new ApiError(response.status, response.statusText, errorBody);
    }

    if (response.status === 204) {
        return undefined as T;
    }

    return response.json() as Promise<T>;
}

// ---------------------------------------------------------------------------
// Public helpers
// ---------------------------------------------------------------------------

/** GET — supports Next.js ISR / SSR caching via `revalidate`. */
export function apiGet<T>(endpoint: string, options: GetOptions = {}): Promise<T> {
    const { revalidate, ...rest } = options;
    return request<T>('GET', endpoint, undefined, rest, revalidate);
}

/** POST — sends `body` as JSON; no caching. */
export function apiPost<T>(endpoint: string, body?: unknown, options: MutationOptions = {}): Promise<T> {
    return request<T>('POST', endpoint, body, options);
}

/** PUT — replaces a resource. */
export function apiPut<T>(endpoint: string, body?: unknown, options: MutationOptions = {}): Promise<T> {
    return request<T>('PUT', endpoint, body, options);
}

/** PATCH — partially updates a resource. */
export function apiPatch<T>(endpoint: string, body?: unknown, options: MutationOptions = {}): Promise<T> {
    return request<T>('PATCH', endpoint, body, options);
}

/** DELETE — removes a resource. */
export function apiDelete<T>(endpoint: string, options: MutationOptions = {}): Promise<T> {
    return request<T>('DELETE', endpoint, undefined, options);
}
