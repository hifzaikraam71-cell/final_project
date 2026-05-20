import { Bell, Lock, Palette, Globe } from 'lucide-react';
import PageHeader from '../components/PageHeader';

const sections = [
  {
    icon: Bell,
    title: 'Notifications',
    desc: 'Configure email and in-app alert preferences.',
  },
  {
    icon: Lock,
    title: 'Security',
    desc: 'Two-factor authentication and password policies.',
  },
  {
    icon: Palette,
    title: 'Appearance',
    desc: 'Dashboard theme and display preferences.',
  },
  {
    icon: Globe,
    title: 'Regional',
    desc: 'Currency, timezone, and language settings.',
  },
];

const Settings = () => (
  <div>
    <PageHeader title="Settings" subtitle="Manage your TrustCom admin portal preferences." />

    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      {sections.map(({ icon: Icon, title, desc }) => (
        <div
          key={title}
          className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 hover:shadow-md transition cursor-pointer"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-blue-50">
              <Icon className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">{title}</h3>
              <p className="text-sm text-gray-500 mt-1">{desc}</p>
              <button
                type="button"
                className="mt-3 text-sm text-blue-600 font-medium hover:underline"
              >
                Configure →
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>

    <div className="mt-6 bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
      <h3 className="font-semibold text-gray-900 mb-4">Admin Profile</h3>
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
          HI
        </div>
        <div>
          <p className="font-semibold text-gray-900">Hifza</p>
          <p className="text-sm text-gray-500">Super Administrator</p>
          <p className="text-sm text-gray-400 mt-0.5">hifza@trustcom.admin</p>
        </div>
      </div>
    </div>
  </div>
);

export default Settings;



