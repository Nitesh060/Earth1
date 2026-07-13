import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Pencil,
  UserX,
  Plus,
  MapPin,
  Ruler,
  Sprout,
  Droplets,
  MoreVertical,
} from 'lucide-react';
import farmerService from '@/services/farmerService';
import FarmerFormModal from '@/components/farmers/FarmerFormModal';
import FarmFormModal from '@/components/farmers/FarmFormModal';
import ConfirmDialog from '@/components/common/ConfirmDialog';
import LoadingSpinner from '@/components/common/LoadingSpinner';

function InfoRow({ label, value }) {
  return (
    <div>
      <dt className="text-xs font-medium uppercase tracking-wide text-neutral-400">{label}</dt>
      <dd className="mt-0.5 text-sm text-neutral-800 dark:text-neutral-100">{value || '—'}</dd>
    </div>
  );
}

function FarmCard({ farm, onEdit, onDeactivate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="card p-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="font-semibold text-neutral-800 dark:text-neutral-100">{farm.label}</p>
          {farm.village ? (
            <p className="mt-0.5 flex items-center gap-1 text-xs text-neutral-400">
              <MapPin className="h-3 w-3" />
              {farm.village}
            </p>
          ) : null}
        </div>
        <div className="relative">
          <button
            type="button"
            className="btn btn-ghost !p-1.5"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Farm actions"
          >
            <MoreVertical className="h-4 w-4" />
          </button>
          {menuOpen ? (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
              <div className="card absolute right-0 z-20 mt-1 w-36 overflow-hidden p-1">
                <button
                  type="button"
                  className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-sm hover:bg-neutral-100 dark:hover:bg-neutral-800"
                  onClick={() => {
                    setMenuOpen(false);
                    onEdit(farm);
                  }}
                >
                  <Pencil className="h-3.5 w-3.5" /> Edit
                </button>
                <button
                  type="button"
                  className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-sm text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20"
                  onClick={() => {
                    setMenuOpen(false);
                    onDeactivate(farm);
                  }}
                >
                  <UserX className="h-3.5 w-3.5" /> Deactivate
                </button>
              </div>
            </>
          ) : null}
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-neutral-500 dark:text-neutral-400">
        <span className="inline-flex items-center gap-1.5">
          <Ruler className="h-3.5 w-3.5" />
          {farm.area} {farm.areaUnit?.toLowerCase()}
        </span>
        {farm.primaryCrop ? (
          <span className="inline-flex items-center gap-1.5">
            <Sprout className="h-3.5 w-3.5" />
            {farm.primaryCrop}
          </span>
        ) : null}
        {farm.irrigationType ? (
          <span className="inline-flex items-center gap-1.5">
            <Droplets className="h-3.5 w-3.5" />
            {farm.irrigationType}
          </span>
        ) : null}
      </div>
    </div>
  );
}

export default function FarmerDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [farmer, setFarmer] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const [showEditFarmer, setShowEditFarmer] = useState(false);
  const [showDeactivateFarmer, setShowDeactivateFarmer] = useState(false);
  const [isDeactivating, setIsDeactivating] = useState(false);

  const [showAddFarm, setShowAddFarm] = useState(false);
  const [editingFarm, setEditingFarm] = useState(null);
  const [deactivatingFarm, setDeactivatingFarm] = useState(null);

  const load = () => {
    setIsLoading(true);
    setError('');
    farmerService
      .get(id)
      .then(setFarmer)
      .catch((err) => setError(err.response?.data?.message || 'Could not load this farmer.'))
      .finally(() => setIsLoading(false));
  };

  useEffect(load, [id]);

  const handleEditFarmer = async (payload) => {
    const updated = await farmerService.update(id, payload);
    setFarmer((prev) => ({ ...prev, ...updated }));
    setShowEditFarmer(false);
  };

  const handleDeactivateFarmer = async () => {
    setIsDeactivating(true);
    try {
      await farmerService.remove(id);
      navigate('/farmers', { replace: true });
    } catch (err) {
      setIsDeactivating(false);
      setError(err.response?.data?.message || 'Could not deactivate this farmer.');
      setShowDeactivateFarmer(false);
    }
  };

  const handleAddFarm = async (payload) => {
    const farm = await farmerService.addFarm(id, payload);
    setFarmer((prev) => ({ ...prev, farms: [farm, ...prev.farms] }));
    setShowAddFarm(false);
  };

  const handleEditFarm = async (payload) => {
    const updated = await farmerService.updateFarm(editingFarm.id, payload);
    setFarmer((prev) => ({
      ...prev,
      farms: prev.farms.map((f) => (f.id === updated.id ? updated : f)),
    }));
    setEditingFarm(null);
  };

  const handleDeactivateFarm = async () => {
    await farmerService.removeFarm(deactivatingFarm.id);
    setFarmer((prev) => ({
      ...prev,
      farms: prev.farms.filter((f) => f.id !== deactivatingFarm.id),
    }));
    setDeactivatingFarm(null);
  };

  if (isLoading) {
    return <LoadingSpinner fullScreen label="Loading farmer…" />;
  }

  if (error && !farmer) {
    return (
      <div className="mx-auto max-w-2xl py-10 text-center">
        <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
        <Link to="/farmers" className="btn btn-ghost mt-4">
          <ArrowLeft className="h-4 w-4" /> Back to farmers
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <Link
        to="/farmers"
        className="inline-flex items-center gap-1.5 text-sm text-neutral-500 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-100"
      >
        <ArrowLeft className="h-4 w-4" /> Farmers
      </Link>

      <div className="card p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-50">{farmer.name}</h1>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-neutral-500 dark:text-neutral-400">
              <MapPin className="h-3.5 w-3.5" />
              {farmer.village}, {farmer.block ? `${farmer.block}, ` : ''}
              {farmer.district}, {farmer.state} {farmer.pincode ? `— ${farmer.pincode}` : ''}
            </p>
          </div>
          <div className="flex gap-2">
            <button type="button" className="btn btn-secondary" onClick={() => setShowEditFarmer(true)}>
              <Pencil className="h-4 w-4" /> Edit
            </button>
            <button
              type="button"
              className="btn bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-300"
              onClick={() => setShowDeactivateFarmer(true)}
            >
              <UserX className="h-4 w-4" /> Deactivate
            </button>
          </div>
        </div>

        <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3">
          <InfoRow label="Phone" value={farmer.phone} />
          <InfoRow label="Gender" value={farmer.gender} />
          <InfoRow label="Aadhaar" value={farmer.aadhaarNumber} />
          <InfoRow label="Field officer" value={farmer.fieldOfficer?.name} />
          <InfoRow label="Registered by" value={farmer.createdBy?.name} />
          <InfoRow label="Registered on" value={new Date(farmer.createdAt).toLocaleDateString()} />
        </dl>
      </div>

      <div>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-neutral-700 dark:text-neutral-200">
            Farms ({farmer.farms?.length ?? 0})
          </h2>
          <button type="button" className="btn btn-secondary" onClick={() => setShowAddFarm(true)}>
            <Plus className="h-4 w-4" /> Add farm
          </button>
        </div>

        {farmer.farms?.length ? (
          <div className="grid gap-3 sm:grid-cols-2">
            {farmer.farms.map((farm) => (
              <FarmCard
                key={farm.id}
                farm={farm}
                onEdit={setEditingFarm}
                onDeactivate={setDeactivatingFarm}
              />
            ))}
          </div>
        ) : (
          <div className="card flex flex-col items-center gap-2 p-8 text-center">
            <Sprout className="h-7 w-7 text-neutral-300 dark:text-neutral-700" />
            <p className="text-sm text-neutral-500 dark:text-neutral-400">No farms added yet.</p>
          </div>
        )}
      </div>

      {showEditFarmer ? (
        <FarmerFormModal farmer={farmer} onClose={() => setShowEditFarmer(false)} onSubmit={handleEditFarmer} />
      ) : null}

      {showDeactivateFarmer ? (
        <ConfirmDialog
          title="Deactivate farmer"
          message={`This hides ${farmer.name} and their farms from the active list. Records are kept for audit history and can be restored later.`}
          confirmLabel="Deactivate"
          isSubmitting={isDeactivating}
          onConfirm={handleDeactivateFarmer}
          onCancel={() => setShowDeactivateFarmer(false)}
        />
      ) : null}

      {showAddFarm ? <FarmFormModal onClose={() => setShowAddFarm(false)} onSubmit={handleAddFarm} /> : null}

      {editingFarm ? (
        <FarmFormModal farm={editingFarm} onClose={() => setEditingFarm(null)} onSubmit={handleEditFarm} />
      ) : null}

      {deactivatingFarm ? (
        <ConfirmDialog
          title="Deactivate farm"
          message={`This removes "${deactivatingFarm.label}" from ${farmer.name}'s active farms.`}
          confirmLabel="Deactivate"
          onConfirm={handleDeactivateFarm}
          onCancel={() => setDeactivatingFarm(null)}
        />
      ) : null}
    </div>
  );
}
