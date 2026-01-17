import React from 'react';
import type { Account } from '../types';

interface DashboardStatsProps {
    accounts: Account[];
}

export const DashboardStats: React.FC<DashboardStatsProps> = ({ accounts }) => {
    const totalAccounts = accounts.length;
    const activeAccounts = accounts.filter((a) => a.status === 'active').length;
    const bannedAccounts = accounts.filter((a) => a.status === 'banned').length;
    const avgQuota = accounts.length > 0
        ? Math.round(accounts.reduce((sum, a) => sum + a.quotaUsed, 0) / accounts.length)
        : 0;

    return (
        <div className="dashboard-grid">
            <div className="stats-card">
                <div className="stats-icon primary">📊</div>
                <div className="stats-info">
                    <h3>{totalAccounts}</h3>
                    <p>Tổng tài khoản</p>
                </div>
            </div>

            <div className="stats-card">
                <div className="stats-icon success">✅</div>
                <div className="stats-info">
                    <h3>{activeAccounts}</h3>
                    <p>Đang hoạt động</p>
                </div>
            </div>

            <div className="stats-card">
                <div className="stats-icon error">🚫</div>
                <div className="stats-info">
                    <h3>{bannedAccounts}</h3>
                    <p>Bị cấm</p>
                </div>
            </div>

            <div className="stats-card">
                <div className="stats-icon warning">📈</div>
                <div className="stats-info">
                    <h3>{avgQuota}%</h3>
                    <p>Quota trung bình</p>
                </div>
            </div>
        </div>
    );
};
