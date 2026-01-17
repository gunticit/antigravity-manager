// Types for Antigravity Manager

export type Proxy = {
    id: string;
    host: string;
    port: number;
    username?: string;
    password?: string;
    type: 'http' | 'https' | 'socks5';
};

export type Account = {
    id: string;
    name: string;
    email: string;
    token: string;
    proxyId?: string; // If null/undefined, use default proxy
    status: 'active' | 'inactive' | 'banned' | 'expired';
    quotaUsed: number; // Percentage 0-100
    lastSync: Date;
    createdAt: Date;
    notes?: string;
};

export type Settings = {
    defaultProxy?: Proxy;
    autoSwitchOnError: boolean;
    syncInterval: number; // minutes
    theme: 'dark' | 'light' | 'system';
};
