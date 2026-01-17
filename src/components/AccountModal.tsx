import React, { useState } from 'react';
import type { Account, Proxy } from '../types';
import { generateId } from '../utils/helpers';

interface AccountModalProps {
    account?: Account;
    proxies: Proxy[];
    defaultProxy?: Proxy;
    onSave: (account: Account) => void;
    onClose: () => void;
}

export const AccountModal: React.FC<AccountModalProps> = ({
    account,
    proxies,
    defaultProxy,
    onSave,
    onClose,
}) => {
    const [formData, setFormData] = useState<Partial<Account>>(
        account || {
            name: '',
            email: '',
            token: '',
            proxyId: undefined,
            status: 'active',
            quotaUsed: 0,
            notes: '',
        }
    );

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const newAccount: Account = {
            id: account?.id || generateId(),
            name: formData.name || '',
            email: formData.email || '',
            token: formData.token || '',
            proxyId: formData.proxyId,
            status: formData.status || 'active',
            quotaUsed: formData.quotaUsed || 0,
            lastSync: new Date(),
            createdAt: account?.createdAt || new Date(),
            notes: formData.notes,
        };

        onSave(newAccount);
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2 className="modal-title">
                        {account ? '✏️ Chỉnh sửa tài khoản' : '➕ Thêm tài khoản mới'}
                    </h2>
                    <button className="modal-close" onClick={onClose}>✕</button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="modal-body">
                        <div className="form-group">
                            <label className="form-label">Tên tài khoản *</label>
                            <input
                                type="text"
                                className="form-input"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                placeholder="Nhập tên tài khoản"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Email *</label>
                            <input
                                type="email"
                                className="form-input"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                placeholder="example@gmail.com"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Token *</label>
                            <textarea
                                className="form-textarea"
                                value={formData.token}
                                onChange={(e) => setFormData({ ...formData, token: e.target.value })}
                                placeholder="Nhập token hoặc refresh token"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Proxy</label>
                            <select
                                className="form-select"
                                value={formData.proxyId || ''}
                                onChange={(e) => setFormData({ ...formData, proxyId: e.target.value || undefined })}
                            >
                                <option value="">
                                    {defaultProxy
                                        ? `🌐 Mặc định (${defaultProxy.host}:${defaultProxy.port})`
                                        : '🚫 Không sử dụng proxy'
                                    }
                                </option>
                                {proxies.map((proxy) => (
                                    <option key={proxy.id} value={proxy.id}>
                                        🔗 {proxy.type.toUpperCase()} - {proxy.host}:{proxy.port}
                                    </option>
                                ))}
                            </select>
                            <p style={{ marginTop: '0.5rem', fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                                Nếu không chọn, tài khoản sẽ sử dụng proxy mặc định
                            </p>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Trạng thái</label>
                            <select
                                className="form-select"
                                value={formData.status}
                                onChange={(e) => setFormData({ ...formData, status: e.target.value as Account['status'] })}
                            >
                                <option value="active">🟢 Hoạt động</option>
                                <option value="inactive">⚪ Tạm dừng</option>
                                <option value="banned">🔴 Bị cấm</option>
                                <option value="expired">🟡 Hết hạn</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Quota đã sử dụng (%)</label>
                            <input
                                type="number"
                                className="form-input"
                                value={formData.quotaUsed}
                                onChange={(e) => setFormData({ ...formData, quotaUsed: Math.min(100, Math.max(0, parseInt(e.target.value) || 0)) })}
                                min="0"
                                max="100"
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Ghi chú</label>
                            <textarea
                                className="form-textarea"
                                value={formData.notes}
                                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                                placeholder="Thêm ghi chú cho tài khoản này..."
                            />
                        </div>
                    </div>

                    <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" onClick={onClose}>
                            Hủy
                        </button>
                        <button type="submit" className="btn btn-primary">
                            {account ? 'Cập nhật' : 'Thêm tài khoản'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};
