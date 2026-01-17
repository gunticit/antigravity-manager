import React from 'react';
import type { Proxy } from '../types';

interface ProxyListProps {
    proxies: Proxy[];
    defaultProxyId?: string;
    onEdit: (proxy: Proxy) => void;
    onDelete: (id: string) => void;
    onSetDefault: (id: string | undefined) => void;
}

export const ProxyList: React.FC<ProxyListProps> = ({
    proxies,
    defaultProxyId,
    onEdit,
    onDelete,
    onSetDefault,
}) => {
    if (proxies.length === 0) {
        return (
            <div className="empty-state">
                <div className="empty-icon">🔌</div>
                <h3 className="empty-title">Chưa có proxy nào</h3>
                <p className="empty-description">
                    Thêm proxy để sử dụng cho các tài khoản của bạn
                </p>
            </div>
        );
    }

    return (
        <div className="proxy-list">
            {proxies.map((proxy) => (
                <div
                    key={proxy.id}
                    className={`proxy-item ${defaultProxyId === proxy.id ? 'default' : ''}`}
                >
                    <div className="proxy-details">
                        <span className="proxy-host">
                            {proxy.host}:{proxy.port}
                            {proxy.username && <span style={{ color: 'var(--color-text-muted)', marginLeft: '0.5rem' }}>🔐</span>}
                        </span>
                        <span className="proxy-type">
                            {proxy.type.toUpperCase()}
                            {defaultProxyId === proxy.id && (
                                <span style={{
                                    marginLeft: '0.5rem',
                                    color: 'var(--color-accent-primary)',
                                    fontWeight: 600
                                }}>
                                    • MẶC ĐỊNH
                                </span>
                            )}
                        </span>
                    </div>

                    <div className="proxy-actions">
                        <button
                            className={`btn btn-icon tooltip ${defaultProxyId === proxy.id ? 'active' : ''}`}
                            data-tooltip={defaultProxyId === proxy.id ? 'Bỏ mặc định' : 'Đặt làm mặc định'}
                            style={defaultProxyId === proxy.id ? {
                                background: 'var(--color-accent-primary)',
                                borderColor: 'var(--color-accent-primary)',
                                color: 'white'
                            } : {}}
                            onClick={() => onSetDefault(defaultProxyId === proxy.id ? undefined : proxy.id)}
                        >
                            ⭐
                        </button>
                        <button
                            className="btn btn-icon tooltip"
                            data-tooltip="Chỉnh sửa"
                            onClick={() => onEdit(proxy)}
                        >
                            ✏️
                        </button>
                        <button
                            className="btn btn-icon btn-danger tooltip"
                            data-tooltip="Xóa"
                            onClick={() => {
                                if (confirm(`Bạn có chắc muốn xóa proxy "${proxy.host}:${proxy.port}"?`)) {
                                    onDelete(proxy.id);
                                }
                            }}
                        >
                            🗑️
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
};
