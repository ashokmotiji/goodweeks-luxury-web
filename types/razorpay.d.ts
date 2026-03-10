export interface RazorpayOptions {
    key: string;
    amount: string | number;
    currency: string;
    name: string;
    description?: string;
    order_id: string;
    handler: (response: any) => void;
    prefill?: {
        name?: string;
        email?: string;
        contact?: string;
    };
    notes?: {
        address?: string;
    };
    theme?: {
        color?: string;
    };
}

export interface RazorpayInstance {
    open: () => void;
    on: (event: string, callback: () => void) => void;
}

declare global {
    interface Window {
        Razorpay: new (options: RazorpayOptions) => RazorpayInstance;
    }
}
