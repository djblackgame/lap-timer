import { ReactNode } from 'react';

interface TabItem {
  id: string;
  label: string;
  icon: string;
}

interface TabsProps {
  tabs: TabItem[];
  activeTab: string;
  onTabChange: (id: string) => void;
}

export default function Tabs({ tabs, activeTab, onTabChange }: TabsProps) {
  return (
    <div style={{
      display: 'flex',
      gap: '8px',
      background: '#f8f9fa',
      borderRadius: '12px',
      padding: '8px',
      marginBottom: '20px',
      border: '1px solid #e5e7eb'
    }}>
      {tabs.map(tab => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          style={{
            flex: 1,
            padding: '12px 8px',
            background: activeTab === tab.id ? 'white' : 'transparent',
            border: activeTab === tab.id ? '2px solid #667eea' : '1px solid transparent',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: activeTab === tab.id ? '600' : '400',
            transition: 'all 0.2s ease',
            boxShadow: activeTab === tab.id ? '0 2px 8px rgba(102, 126, 234, 0.15)' : 'none',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '4px'
          }}
        >
          <span style={{ fontSize: '18px' }}>{tab.icon}</span>
          <span>{tab.label}</span>
        </button>
      ))}
    </div>
  );
}