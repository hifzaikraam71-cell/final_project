const styles = {
  active: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  pending: 'bg-amber-50 text-amber-700 border-amber-200',
  inactive: 'bg-gray-50 text-gray-600 border-gray-200',
  paused: 'bg-orange-50 text-orange-700 border-orange-200',
  resolved: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  open: 'bg-blue-50 text-blue-700 border-blue-200',
  ignored: 'bg-gray-50 text-gray-600 border-gray-200',
  approved: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  rejected: 'bg-red-50 text-red-700 border-red-200',
};

const StatusBadge = ({ status }) => (
  <span
    className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium border capitalize ${
      styles[status] || styles.pending
    }`}
  >
    {status}
  </span>
);

export default StatusBadge;





