import { useState } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { Account, Proxy } from './types';
import { DashboardStats } from './components/DashboardStats';
import { AccountTable } from './components/AccountTable';
import { AccountModal } from './components/AccountModal';
import { ProxyList } from './components/ProxyList';
import { ProxyModal } from './components/ProxyModal';
import './App.css';

// Sample data for demo
const sampleAccounts: Account[] = [
  {
    id: '1',
    name: 'Account Pro 1',
    email: 'account1@gmail.com',
    token: 'sample-token-1',
    status: 'active',
    quotaUsed: 35,
    lastSync: new Date(),
    createdAt: new Date('2024-01-01'),
  },
  {
    id: '2',
    name: 'Account Pro 2',
    email: 'account2@gmail.com',
    token: 'sample-token-2',
    proxyId: 'proxy-1',
    status: 'active',
    quotaUsed: 65,
    lastSync: new Date(),
    createdAt: new Date('2024-01-15'),
  },
  {
    id: '3',
    name: 'Account Free',
    email: 'free@gmail.com',
    token: 'sample-token-3',
    status: 'expired',
    quotaUsed: 100,
    lastSync: new Date('2024-12-01'),
    createdAt: new Date('2024-02-01'),
  },
];

const sampleProxies: Proxy[] = [
  {
    id: 'proxy-default',
    host: 'proxy.default.com',
    port: 8080,
    type: 'http',
  },
  {
    id: 'proxy-1',
    host: '192.168.1.100',
    port: 1080,
    type: 'socks5',
    username: 'user1',
    password: 'pass1',
  },
];

type TabType = 'accounts' | 'proxies';

function App() {
  // State với localStorage
  const [accounts, setAccounts] = useLocalStorage<Account[]>('antigravity-accounts', sampleAccounts);
  const [proxies, setProxies] = useLocalStorage<Proxy[]>('antigravity-proxies', sampleProxies);
  const [defaultProxyId, setDefaultProxyId] = useLocalStorage<string | undefined>('antigravity-default-proxy', 'proxy-default');

  // UI State
  const [activeTab, setActiveTab] = useState<TabType>('accounts');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAccountModal, setShowAccountModal] = useState(false);
  const [showProxyModal, setShowProxyModal] = useState(false);
  const [editingAccount, setEditingAccount] = useState<Account | undefined>();
  const [editingProxy, setEditingProxy] = useState<Proxy | undefined>();

  // Get default proxy
  const defaultProxy = proxies.find((p) => p.id === defaultProxyId);

  // Account handlers
  const handleSaveAccount = (account: Account) => {
    const existingIndex = accounts.findIndex((a) => a.id === account.id);
    if (existingIndex >= 0) {
      const updated = [...accounts];
      updated[existingIndex] = account;
      setAccounts(updated);
    } else {
      setAccounts([...accounts, account]);
    }
    setShowAccountModal(false);
    setEditingAccount(undefined);
  };

  const handleEditAccount = (account: Account) => {
    setEditingAccount(account);
    setShowAccountModal(true);
  };

  const handleDeleteAccount = (id: string) => {
    setAccounts(accounts.filter((a) => a.id !== id));
  };

  // Proxy handlers
  const handleSaveProxy = (proxy: Proxy) => {
    const existingIndex = proxies.findIndex((p) => p.id === proxy.id);
    if (existingIndex >= 0) {
      const updated = [...proxies];
      updated[existingIndex] = proxy;
      setProxies(updated);
    } else {
      setProxies([...proxies, proxy]);
    }
    setShowProxyModal(false);
    setEditingProxy(undefined);
  };

  const handleEditProxy = (proxy: Proxy) => {
    setEditingProxy(proxy);
    setShowProxyModal(true);
  };

  const handleDeleteProxy = (id: string) => {
    setProxies(proxies.filter((p) => p.id !== id));
    // Clear default if deleted
    if (defaultProxyId === id) {
      setDefaultProxyId(undefined);
    }
    // Clear from accounts
    setAccounts(accounts.map((a) =>
      a.proxyId === id ? { ...a, proxyId: undefined } : a
    ));
  };

  const handleSetDefaultProxy = (id: string | undefined) => {
    setDefaultProxyId(id);
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <div className="logo-icon">🚀</div>
            <span className="logo-text">Antigravity Manager</span>
          </div>

          <div className="header-actions">
            <button
              className="btn btn-primary"
              onClick={() => {
                if (activeTab === 'accounts') {
                  setEditingAccount(undefined);
                  setShowAccountModal(true);
                } else {
                  setEditingProxy(undefined);
                  setShowProxyModal(true);
                }
              }}
            >
              ➕ {activeTab === 'accounts' ? 'Thêm tài khoản' : 'Thêm proxy'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="main">
        {/* Dashboard Stats */}
        <DashboardStats accounts={accounts} />

        {/* Tabs */}
        <div className="tabs">
          <button
            className={`tab ${activeTab === 'accounts' ? 'active' : ''}`}
            onClick={() => setActiveTab('accounts')}
          >
            👤 Tài khoản ({accounts.length})
          </button>
          <button
            className={`tab ${activeTab === 'proxies' ? 'active' : ''}`}
            onClick={() => setActiveTab('proxies')}
          >
            🔌 Proxy ({proxies.length})
          </button>
        </div>

        {/* Content */}
        {activeTab === 'accounts' && (
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">📋 Danh sách tài khoản</h2>
              <div className="search-input">
                <span className="search-icon">🔍</span>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Tìm kiếm tài khoản..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{ paddingLeft: '40px', width: '300px' }}
                />
              </div>
            </div>
            <div className="card-body" style={{ padding: 0 }}>
              <AccountTable
                accounts={accounts}
                proxies={proxies}
                defaultProxy={defaultProxy}
                onEdit={handleEditAccount}
                onDelete={handleDeleteAccount}
                searchQuery={searchQuery}
              />
            </div>
          </div>
        )}

        {activeTab === 'proxies' && (
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">🔌 Quản lý Proxy</h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
                  Proxy mặc định: {defaultProxy ? `${defaultProxy.host}:${defaultProxy.port}` : 'Chưa thiết lập'}
                </span>
              </div>
            </div>
            <div className="card-body">
              <ProxyList
                proxies={proxies}
                defaultProxyId={defaultProxyId}
                onEdit={handleEditProxy}
                onDelete={handleDeleteProxy}
                onSetDefault={handleSetDefaultProxy}
              />
            </div>
          </div>
        )}
      </main>

      {/* Account Modal */}
      {showAccountModal && (
        <AccountModal
          account={editingAccount}
          proxies={proxies}
          defaultProxy={defaultProxy}
          onSave={handleSaveAccount}
          onClose={() => {
            setShowAccountModal(false);
            setEditingAccount(undefined);
          }}
        />
      )}

      {/* Proxy Modal */}
      {showProxyModal && (
        <ProxyModal
          proxy={editingProxy}
          onSave={handleSaveProxy}
          onClose={() => {
            setShowProxyModal(false);
            setEditingProxy(undefined);
          }}
        />
      )}
    </div>
  );
}

export default App;
