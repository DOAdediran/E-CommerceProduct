import { LayoutDashboard, Package, Tag, BarChart2, Settings } from 'lucide-react';

const nav = [
  { icon: LayoutDashboard, label: 'Dashboard' },
  { icon: Package, label: 'Products', active: true, badge: 20 },
  { icon: Tag, label: 'Categories' },
  { icon: BarChart2, label: 'Analytics' },
  { icon: Settings, label: 'Settings' },
];

export default function Sidebar() {
  return (
    <aside className="hidden lg:flex flex-col w-56 bg-gray-900 min-h-screen flex-shrink-0">
      <div className="h-16 flex items-center px-5 border-b border-gray-800">
        <span className="text-gray-500 text-xs font-semibold uppercase tracking-widest">Menu</span>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {nav.map((item) => (
          <button
            key={item.label}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
              item.active
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40'
                : 'text-gray-400 hover:text-white hover:bg-gray-800'
            }`}
          >
            <item.icon size={15} />
            <span className="flex-1 text-left">{item.label}</span>
            {item.badge && (
              <span className={`text-xs px-1.5 py-0.5 rounded-full font-bold ${item.active ? 'bg-blue-500' : 'bg-gray-700 text-gray-400'}`}>
                {item.badge}
              </span>
            )}
          </button>
        ))}
      </nav>
      <div className="m-3 p-4 bg-gradient-to-br from-blue-700 to-blue-900 rounded-xl">
        <p className="text-white text-xs font-semibold mb-1">Quick Tip</p>
        <p className="text-blue-200 text-xs leading-relaxed">Hover a row to reveal view, edit, and delete actions.</p>
      </div>
    </aside>
  );
}
