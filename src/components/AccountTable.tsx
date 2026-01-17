import React from 'react';
import type { Account, Proxy } from '../types';
import { getStatusLabel, formatDate } from '../utils/helpers';

interface AccountTableProps {
    accounts: Account[];
    proxies: Proxy[];
    defaultProxy?: Proxy;
    onEdit: (account: Account) => void;
    onDelete: (id: string) => void;
    searchQuery: string;
}

export const AccountTable: React.FC<AccountTableProps> = ({
    accounts,
    proxies,
    defaultProxy,
    onEdit,
    onDelete,
    searchQuery,
}) => {
    const filteredAccounts = accounts.filter(
        (account) =>
            account.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            account.email.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const getProxyDisplay = (proxyId?: string) => {
        if (!proxyId) {
            if (defaultProxy) {
                return (
                    <span className="proxy-tag default">
                        🌐 {defaultProxy.host}:{defaultProxy.port}
                    </span>
                );
            }
            return <span className="proxy-tag">🚫 Không proxy</span>;
        }

        const proxy = proxies.find((p) => p.id === proxyId);
        if (!proxy) {
            return <span className="proxy-tag">❓ Không tìm thấy</span>;
        }

        return (
            <span className="proxy-tag custom">
                🔗 {proxy.host}:{proxy.port}
            </span>
        );
    };

    const getQuotaClass = (quota: number) => {
        if (quota < 50) return 'low';
        if (quota < 80) return 'medium';
        return 'high';
    };

    if (filteredAccounts.length === 0) {
        return (
            <div className="empty-state">
                <div className="empty-icon">📭</div>
                <h3 className="empty-title">
                    {searchQuery ? 'Không tìm thấy tài khoản' : 'Chưa có tài khoản nào'}
                </h3>
                <p className="empty-description">
                    {searchQuery
                        ? 'Thử tìm kiếm với từ khóa khác'
                        : 'Bắt đầu bằng cách thêm tài khoản Antigravity đầu tiên'
                    }
                </p>
            </div>
        );
    }

    return (
        <div className="table-container">
            <table className="table">
                <thead>
                    <tr>
                        <th>Tài khoản</th>
                        <th>Trạng thái</th>
                        <th>Quota</th>
                        <th>Proxy</th>
                        <th>Đồng bộ lần cuối</th>
                        <th>Hành động</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredAccounts.map((account) => (
                        <tr key={account.id}>
                            <td>
                                <div className="account-info">
                                    <span className="account-name">{account.name}</span>
                                    <span className="account-email">{account.email}</span>
                                </div>
                            </td>
                            <td>
                                <span className={`status-badge ${account.status}`}>
                                    <span className="status-dot"></span>
                                    {getStatusLabel(account.status)}
                                </span>
                            </td>
                            <td>
                                <div className="quota-display">
                                    <div className="progress-bar">
                                        <div
                                            className={`progress-fill ${getQuotaClass(account.quotaUsed)}`}
                                            style={{ width: `${account.quotaUsed}%` }}
                                        />
                                    </div>
                                    <span className="quota-text">{account.quotaUsed}%</span>
                                </div>
                            </td>
                            <td>{getProxyDisplay(account.proxyId)}</td>
                            <td style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
                                {formatDate(account.lastSync)}
                            </td>
                            <td>
                                <div className="actions-cell">
                                    <button
                                        className="btn btn-icon tooltip"
                                        data-tooltip="Chỉnh sửa"
                                        onClick={() => onEdit(account)}
                                    >
                                        ✏️
                                    </button>
                                    <button
                                        className="btn btn-icon btn-danger tooltip"
                                        data-tooltip="Xóa"
                                        onClick={() => {
                                            if (confirm(`Bạn có chắc muốn xóa tài khoản "${account.name}"?`)) {
                                                onDelete(account.id);
                                            }
                                        }}
                                    >
                                        🗑️
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};
