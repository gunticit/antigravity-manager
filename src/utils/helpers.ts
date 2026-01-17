import type { Proxy } from '../types';

export function generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

export function formatProxy(proxy: Proxy | undefined): string {
    if (!proxy) return 'Không sử dụng proxy';

    const auth = proxy.username && proxy.password
        ? `${proxy.username}:${proxy.password}@`
        : '';

    return `${proxy.type}://${auth}${proxy.host}:${proxy.port}`;
}

export function parseProxyString(proxyStr: string): Partial<Proxy> | null {
    try {
        // Format: type://username:password@host:port or type://host:port
        const regex = /^(https?|socks5):\/\/(?:([^:]+):([^@]+)@)?([^:]+):(\d+)$/;
        const match = proxyStr.match(regex);

        if (!match) return null;

        return {
            type: match[1] as Proxy['type'],
            username: match[2] || undefined,
            password: match[3] || undefined,
            host: match[4],
            port: parseInt(match[5], 10),
        };
    } catch {
        return null;
    }
}

export function getStatusColor(status: string): string {
    switch (status) {
        case 'active':
            return '#10b981';
        case 'inactive':
            return '#6b7280';
        case 'banned':
            return '#ef4444';
        case 'expired':
            return '#f59e0b';
        default:
            return '#6b7280';
    }
}

export function getStatusLabel(status: string): string {
    switch (status) {
        case 'active':
            return 'Hoạt động';
        case 'inactive':
            return 'Tạm dừng';
        case 'banned':
            return 'Bị cấm';
        case 'expired':
            return 'Hết hạn';
        default:
            return 'Không xác định';
    }
}

export function formatDate(date: Date | string): string {
    const d = new Date(date);
    return d.toLocaleDateString('vi-VN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
    });
}
