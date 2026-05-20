import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { PiggyBank, ArrowLeft, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import api, { getApiErrorMessage } from '../api/axios';
import PageHeader from '../components/PageHeader';
import { useAuth } from '../context/AuthContext';

const initialForm = {
  name: '',
  description: '',
  creator: 'Hifza',
  maxMembers: 20,
  monthlyAmount: '',
  durationMonths: 12,
  status: 'active',
};

const CreateCommittee = () => {
  const { admin } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    ...initialForm,
    creator: admin?.name || 'Hifza',
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Committee name is required';
    if (!form.monthlyAmount || Number(form.monthlyAmount) < 1) {
      next.monthlyAmount = 'Enter a valid monthly amount';
    }
    if (form.maxMembers && Number(form.maxMembers) < 1) {
      next.maxMembers = 'Max members must be at least 1';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const { data } = await api.post('/committees', {
        name: form.name.trim(),
        description: form.description.trim(),
        creator: form.creator.trim(),
        maxMembers: Number(form.maxMembers),
        monthlyAmount: Number(form.monthlyAmount),
        durationMonths: Number(form.durationMonths),
        status: form.status,
      });

      toast.success(data.message || 'Committee created successfully!');
      navigate('/savings-groups');
    } catch (err) {
      toast.error(getApiErrorMessage(err, 'Failed to create committee'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <PageHeader
        title="Create Committee"
        subtitle="Set up a new savings committee — saved directly to the database."
      >
        <Link
          to="/savings-groups"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Groups
        </Link>
      </PageHeader>

      <div className="max-w-2xl">
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8 space-y-6"
        >
          <div className="flex items-center gap-3 pb-4 border-b border-gray-100">
            <div className="p-3 rounded-xl bg-blue-50">
              <PiggyBank className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h2 className="font-semibold text-gray-900">Committee Details</h2>
              <p className="text-sm text-gray-500">All fields marked * are required</p>
            </div>
          </div>

          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1.5">
              Committee Name *
            </label>
            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Unity Savings Circle"
              className={`w-full px-4 py-3 rounded-xl border outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.name ? 'border-red-300' : 'border-gray-200'
              }`}
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1.5">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              rows={3}
              value={form.description}
              onChange={handleChange}
              placeholder="Brief purpose of this committee..."
              className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="creator" className="block text-sm font-medium text-gray-700 mb-1.5">
                Creator / Admin Name
              </label>
              <input
                id="creator"
                name="creator"
                type="text"
                value={form.creator}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1.5">
                Status
              </label>
              <select
                id="status"
                name="status"
                value={form.status}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              >
                <option value="active">Active</option>
                <option value="pending">Pending</option>
                <option value="paused">Paused</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div>
              <label htmlFor="monthlyAmount" className="block text-sm font-medium text-gray-700 mb-1.5">
                Monthly Amount (PKR) *
              </label>
              <input
                id="monthlyAmount"
                name="monthlyAmount"
                type="number"
                min="1"
                value={form.monthlyAmount}
                onChange={handleChange}
                placeholder="15000"
                className={`w-full px-4 py-3 rounded-xl border outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.monthlyAmount ? 'border-red-300' : 'border-gray-200'
                }`}
              />
              {errors.monthlyAmount && (
                <p className="text-red-500 text-xs mt-1">{errors.monthlyAmount}</p>
              )}
            </div>
            <div>
              <label htmlFor="maxMembers" className="block text-sm font-medium text-gray-700 mb-1.5">
                Max Members
              </label>
              <input
                id="maxMembers"
                name="maxMembers"
                type="number"
                min="1"
                value={form.maxMembers}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label htmlFor="durationMonths" className="block text-sm font-medium text-gray-700 mb-1.5">
                Duration (months)
              </label>
              <input
                id="durationMonths"
                name="durationMonths"
                type="number"
                min="1"
                value={form.durationMonths}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-6 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition disabled:opacity-60 shadow-sm"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Creating...
                </>
              ) : (
                'Create Committee'
              )}
            </button>
            <button
              type="button"
              onClick={() => navigate('/savings-groups')}
              disabled={loading}
              className="py-3 px-6 rounded-xl border border-gray-200 text-gray-700 font-medium hover:bg-gray-50 transition disabled:opacity-60"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateCommittee;

