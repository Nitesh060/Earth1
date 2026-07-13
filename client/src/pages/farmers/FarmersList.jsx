import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Plus, Sprout, MapPin } from 'lucide-react';
import farmerService from '@/services/farmerService';
import FarmerFormModal from '@/components/farmers/FarmerFormModal';
import Pagination from '@/components/common/Pagination';
import LoadingSpinner from '@/components/common/LoadingSpinner';

export default function FarmersList() {
  const [farmers, setFarmers] = useState([]);
  const [meta, setMeta] = useState({ page: 1, totalPages: 1, total: 0 });
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 350);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => setPage(1), [debouncedSearch]);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    setError('');

    farmerService
      .list({ page, limit: 20, search: debouncedSearch || undefined })
      .then(({ data, meta: responseMeta }) => {
        if (cancelled) return;
        setFarmers(data);
        setMeta(responseMeta);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err.response?.data?.message || 'Could not load farmers.');
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [page, debouncedSearch]);

  const handleCreate = async (payload) => {
    const farmer = await farmerService.create(payload);
    setShowCreateModal(false);
    setFarmers((prev) => [farmer, ...prev]);
    setMeta((prev) => ({ ...prev, total: prev.total + 1 }));
  };

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Farmers</h1>
          <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
            {meta.total} farmer{meta.total === 1 ? '' : 's'} on record.
          </p>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => setShowCreateModal(true)}>
          <Plus className="h-4 w-4" />
          Register farmer
        </button>
      </div>

      <div className="relative max-w-sm">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
        <input
          className="input pl-9"
          placeholder="Search by name, phone, or village…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="card overflow-hidden">
        {isLoading ? (
          <div className="p-10">
            <LoadingSpinner label="Loading farmers…" />
          </div>
        ) : error ? (
          <p className="p-6 text-sm text-red-600 dark:text-red-400">{error}</p>
        ) : farmers.length === 0 ? (
          <div className="flex flex-col items-center gap-2 p-10 text-center">
            <Sprout className="h-8 w-8 text-neutral-300 dark:text-neutral-700" />
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              {debouncedSearch ? 'No farmers match your search.' : 'No farmers registered yet.'}
            </p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-neutral-100 text-left text-xs font-semibold uppercase tracking-wide text-neutral-400 dark:border-neutral-800">
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Phone</th>
                    <th className="px-4 py-3">Location</th>
                    <th className="px-4 py-3">Farms</th>
                    <th className="px-4 py-3">Field officer</th>
                  </tr>
                </thead>
                <tbody>
                  {farmers.map((farmer) => (
                    <tr
                      key={farmer.id}
                      className="border-b border-neutral-50 last:border-0 hover:bg-neutral-50 dark:border-neutral-800/60 dark:hover:bg-neutral-800/40"
                    >
                      <td className="px-4 py-3">
                        <Link
                          to={`/farmers/${farmer.id}`}
                          className="font-medium text-neutral-800 hover:text-primary-600 dark:text-neutral-100 dark:hover:text-primary-400"
                        >
                          {farmer.name}
                        </Link>
                      </td>
                      <td className="px-4 py-3 text-neutral-500 dark:text-neutral-400">{farmer.phone}</td>
                      <td className="px-4 py-3 text-neutral-500 dark:text-neutral-400">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" />
                          {farmer.village}, {farmer.district}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-neutral-500 dark:text-neutral-400">
                        {farmer._count?.farms ?? 0}
                      </td>
                      <td className="px-4 py-3 text-neutral-500 dark:text-neutral-400">
                        {farmer.fieldOfficer?.name || '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Pagination page={meta.page} totalPages={meta.totalPages} total={meta.total} onPageChange={setPage} />
          </>
        )}
      </div>

      {showCreateModal ? (
        <FarmerFormModal onClose={() => setShowCreateModal(false)} onSubmit={handleCreate} />
      ) : null}
    </div>
  );
}
