import React, { useState } from 'react';
import type { Proxy } from '../types';
import { generateId } from '../utils/helpers';

interface ProxyModalProps {
    proxy?: Proxy;
    onSave: (proxy: Proxy) => void;
    onClose: () => void;
}

export const ProxyModal: React.FC<ProxyModalProps> = ({
    proxy,
    onSave,
    onClose,
}) => {
    const [formData, setFormData] = useState<Partial<Proxy>>(
        proxy || {
            host: '',
            port: 8080,
            username: '',
            password: '',
            type: 'http',
        }
    );

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const newProxy: Proxy = {
            id: proxy?.id || generateId(),
            host: formData.host || '',
            port: formData.port || 8080,
            username: formData.username || undefined,
            password: formData.password || undefined,
            type: formData.type || 'http',
        };

        onSave(newProxy);
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2 className="modal-title">
                        {proxy ? '✏️ Chỉnh sửa Proxy' : '➕ Thêm Proxy mới'}
                    </h2>
                    <button className="modal-close" onClick={onClose}>✕</button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="modal-body">
                        <div className="form-group">
                            <label className="form-label">Loại Proxy *</label>
                            <select
                                className="form-select"
                                value={formData.type}
                                onChange={(e) => setFormData({ ...formData, type: e.target.value as Proxy['type'] })}
                            >
                                <option value="http">HTTP</option>
                                <option value="https">HTTPS</option>
                                <option value="socks5">SOCKS5</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Host *</label>
                            <input
                                type="text"
                                className="form-input"
                                value={formData.host}
                                onChange={(e) => setFormData({ ...formData, host: e.target.value })}
                                placeholder="proxy.example.com hoặc 192.168.1.1"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Port *</label>
                            <input
                                type="number"
                                className="form-input"
                                value={formData.port}
                                onChange={(e) => setFormData({ ...formData, port: parseInt(e.target.value) || 8080 })}
                                min="1"
                                max="65535"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Username (tùy chọn)</label>
                            <input
                                type="text"
                                className="form-input"
                                value={formData.username}
                                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                                placeholder="Để trống nếu không yêu cầu"
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Password (tùy chọn)</label>
                            <input
                                type="password"
                                className="form-input"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                placeholder="Để trống nếu không yêu cầu"
                            />
                        </div>

                        <div style={{
                            padding: 'var(--spacing-md)',
                            background: 'var(--color-bg-tertiary)',
                            borderRadius: 'var(--radius-md)',
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.875rem'
                        }}>
                            <span style={{ color: 'var(--color-text-muted)' }}>Preview: </span>
                            <span style={{ color: 'var(--color-accent-primary)' }}>
                                {formData.type}://{formData.username && formData.password ? `${formData.username}:***@` : ''}{formData.host}:{formData.port}
                            </span>
                        </div>
                    </div>

                    <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" onClick={onClose}>
                            Hủy
                        </button>
                        <button type="submit" className="btn btn-primary">
                            {proxy ? 'Cập nhật' : 'Thêm Proxy'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};
