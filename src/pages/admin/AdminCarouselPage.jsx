import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp, Save, Trash2, Upload } from 'lucide-react';
import { adminApi } from '../../api/adminApi.js';
import { ConfirmModal } from '../../components/common/ConfirmModal.jsx';
import { resizePosterImage } from '../../utils/imageResize.js';

function PosterCard({ poster, onSaved, onDeleteRequest, onMove, index, total }) {
  const [altText, setAltText] = useState(poster.altText || '');
  const [targetUrl, setTargetUrl] = useState(poster.targetUrl || '');
  const [isActive, setIsActive] = useState(Boolean(poster.isActive));
  const [desktopFile, setDesktopFile] = useState(null);
  const [mobileFile, setMobileFile] = useState(null);
  const [desktopUrl, setDesktopUrl] = useState(poster.desktopImageUrl || '');
  const [mobileUrl, setMobileUrl] = useState(poster.mobileImageUrl || '');
  const [desktopPreview, setDesktopPreview] = useState(poster.desktopImageUrl || '');
  const [mobilePreview, setMobilePreview] = useState(poster.mobileImageUrl || '');
  const [progress, setProgress] = useState(0);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  useEffect(() => {
    setAltText(poster.altText || '');
    setTargetUrl(poster.targetUrl || '');
    setIsActive(Boolean(poster.isActive));
    setDesktopPreview(poster.desktopImageUrl || '');
    setMobilePreview(poster.mobileImageUrl || '');
    setDesktopUrl(poster.desktopImageUrl || '');
    setMobileUrl(poster.mobileImageUrl || '');
    setDesktopFile(null);
    setMobileFile(null);
  }, [poster]);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMsg('');
    setErr('');
    setProgress(0);
    try {
      const fd = new FormData();
      fd.append('altText', altText);
      fd.append('targetUrl', targetUrl);
      fd.append('isActive', String(isActive));
      fd.append('displayOrder', String(poster.displayOrder));
      if (desktopFile) {
        fd.append('desktopImage', desktopFile);
      } else if (desktopUrl.trim()) {
        fd.append('desktopImageUrl', desktopUrl.trim());
      }
      if (mobileFile) {
        fd.append('mobileImage', mobileFile);
      } else {
        fd.append('mobileImageUrl', mobileUrl.trim());
      }

      const res = await adminApi.savePoster(poster.slotNumber, fd, (evt) => {
        if (evt.total) setProgress(Math.round((evt.loaded / evt.total) * 100));
      });
      setMsg('Poster saved successfully.');
      onSaved(res.poster);
    } catch (error) {
      setErr(error.response?.data?.message || 'Failed to save poster.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSave}
      className="rounded-xl border border-forest/15 bg-white p-6 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-forest/10 pb-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-leaf">
            Slot 0{poster.slotNumber} • Display Order #{poster.displayOrder}
          </span>
          <h2 className="font-serif text-xl font-semibold text-forest">
            Poster 0{poster.slotNumber}
          </h2>
          {poster.updatedAt && (
            <p className="text-xs text-muted">
              Last updated: {new Date(poster.updatedAt).toLocaleString('en-IN')}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={index === 0}
            onClick={() => onMove(index, -1)}
            className="rounded border border-forest/20 p-1.5 text-forest hover:bg-ivory disabled:opacity-30"
            title="Move Earlier"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
          <button
            type="button"
            disabled={index === total - 1}
            onClick={() => onMove(index, 1)}
            className="rounded border border-forest/20 p-1.5 text-forest hover:bg-ivory disabled:opacity-30"
            title="Move Later"
          >
            <ArrowDown className="h-4 w-4" />
          </button>
          <label
            className={`ml-2 inline-flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
              isActive
                ? 'border-green-300 bg-green-50 text-green-800'
                : 'border-amber-300 bg-amber-50 text-amber-900'
            }`}
          >
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              className="h-4 w-4 rounded border-forest/30 text-forest"
            />
            {isActive ? 'Active (Live on Home)' : 'Inactive (Tick to Show)'}
          </label>
        </div>
      </div>

      {msg && (
        <div className="mt-4 rounded border border-leaf/30 bg-ivory px-3 py-2 text-xs text-forest">
          {msg}
        </div>
      )}
      {err && (
        <div className="mt-4 rounded border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-800">
          {err}
        </div>
      )}

      <div className="mt-5 grid gap-6 md:grid-cols-2">
        {/* Desktop Image */}
        <div className="space-y-2">
          <div className="text-xs font-semibold uppercase text-muted">
            Desktop Poster (1920 × 800 recommended)
          </div>
          <div className="flex h-40 items-center justify-center overflow-hidden rounded-lg border border-dashed border-forest/25 bg-ivory">
            {desktopPreview ? (
              <img
                src={desktopPreview}
                alt="Desktop preview"
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="text-xs text-muted">No desktop poster uploaded</span>
            )}
          </div>
          <label className="btn-outline w-full cursor-pointer text-xs">
            <Upload className="h-3.5 w-3.5" />
            {desktopPreview ? 'Replace Desktop Poster' : 'Upload Desktop Poster'}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              onChange={async (e) => {
                const f = e.target.files?.[0];
                if (f) {
                  try {
                    const resized = await resizePosterImage(f, 1920, 800);
                    setDesktopFile(resized);
                    setDesktopUrl('');
                    setDesktopPreview((prev) => {
                      if (prev?.startsWith('blob:')) URL.revokeObjectURL(prev);
                      return URL.createObjectURL(resized);
                    });
                    setErr('');
                  } catch {
                    setErr('Could not process desktop image.');
                  }
                }
              }}
            />
          </label>
          <input
            type="url"
            placeholder="Or Desktop Image URL (https://...)"
            value={desktopUrl}
            onChange={(e) => {
              setDesktopUrl(e.target.value);
              if (e.target.value.trim()) {
                setDesktopFile(null);
                setDesktopPreview(e.target.value.trim());
              }
            }}
            className="w-full rounded border border-forest/25 px-3 py-1.5 text-xs"
          />
        </div>

        {/* Mobile Image */}
        <div className="space-y-2">
          <div className="text-xs font-semibold uppercase text-muted">
            Mobile Poster (1080 × 1350 optional)
          </div>
          <div className="flex h-40 items-center justify-center overflow-hidden rounded-lg border border-dashed border-forest/25 bg-ivory">
            {mobilePreview ? (
              <img
                src={mobilePreview}
                alt="Mobile preview"
                className="h-full w-auto object-contain"
              />
            ) : (
              <span className="text-xs text-muted">Optional — uses desktop if empty</span>
            )}
          </div>
          <label className="btn-outline w-full cursor-pointer text-xs">
            <Upload className="h-3.5 w-3.5" />
            {mobilePreview ? 'Replace Mobile Poster' : 'Upload Mobile Poster'}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              onChange={async (e) => {
                const f = e.target.files?.[0];
                if (f) {
                  try {
                    const resized = await resizePosterImage(f, 1080, 1350);
                    setMobileFile(resized);
                    setMobileUrl('');
                    setMobilePreview((prev) => {
                      if (prev?.startsWith('blob:')) URL.revokeObjectURL(prev);
                      return URL.createObjectURL(resized);
                    });
                    setErr('');
                  } catch {
                    setErr('Could not process mobile image.');
                  }
                }
              }}
            />
          </label>
          <input
            type="url"
            placeholder="Or Mobile Image URL (https://...)"
            value={mobileUrl}
            onChange={(e) => {
              setMobileUrl(e.target.value);
              if (e.target.value.trim()) {
                setMobileFile(null);
                setMobilePreview(e.target.value.trim());
              } else if (!mobileFile) {
                setMobilePreview('');
              }
            }}
            className="w-full rounded border border-forest/25 px-3 py-1.5 text-xs"
          />
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold uppercase text-muted">
            Alternative Text (Accessibility)
          </label>
          <input
            type="text"
            value={altText}
            onChange={(e) => setAltText(e.target.value)}
            placeholder="Describe poster artwork"
            className="mt-1 w-full rounded-md border border-forest/25 px-3 py-2 text-sm focus:border-forest focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase text-muted">
            Optional Destination Link
          </label>
          <input
            type="text"
            value={targetUrl}
            onChange={(e) => setTargetUrl(e.target.value)}
            placeholder="/donate or https://..."
            className="mt-1 w-full rounded-md border border-forest/25 px-3 py-2 text-sm focus:border-forest focus:outline-none"
          />
        </div>
      </div>

      {saving && progress > 0 && (
        <div className="mt-4 h-1.5 w-full overflow-hidden rounded bg-ivory">
          <div className="h-full bg-gold transition-all" style={{ width: `${progress}%` }} />
        </div>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-forest/10 pt-4">
        <button
          type="button"
          onClick={() => onDeleteRequest(poster.slotNumber)}
          disabled={!poster.desktopImageUrl && !poster.mobileImageUrl}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-red-700 hover:underline disabled:opacity-40"
        >
          <Trash2 className="h-3.5 w-3.5" />
          Remove Poster
        </button>

        <button type="submit" disabled={saving} className="btn-primary text-xs">
          <Save className="h-3.5 w-3.5" />
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>
    </form>
  );
}

export function AdminCarouselPage() {
  const [posters, setPosters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteSlot, setDeleteSlot] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadPosters = () => {
    adminApi
      .getPosters()
      .then((d) => setPosters(d.posters || []))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadPosters();
  }, []);

  const handleMove = async (index, dir) => {
    const targetIdx = index + dir;
    if (targetIdx < 0 || targetIdx >= posters.length) return;
    const copy = [...posters];
    const [moved] = copy.splice(index, 1);
    copy.splice(targetIdx, 0, moved);
    const order = copy.map((p) => p.slotNumber);
    const res = await adminApi.reorderPosters(order);
    setPosters(res.posters);
  };

  const confirmDelete = async () => {
    if (!deleteSlot) return;
    setDeleting(true);
    try {
      await adminApi.deletePoster(deleteSlot);
      setDeleteSlot(null);
      loadPosters();
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-forest">Homepage Carousel</h1>
        <p className="mt-1 text-sm text-muted">
          Manage the 3 dynamic homepage poster slots. Active posters reflect live immediately.
        </p>
      </div>

      {loading ? (
        <div className="text-sm text-muted">Loading carousel slots...</div>
      ) : (
        <div className="space-y-6">
          {posters.map((poster, index) => (
            <PosterCard
              key={poster.slotNumber}
              poster={poster}
              index={index}
              total={posters.length}
              onMove={handleMove}
              onSaved={() => loadPosters()}
              onDeleteRequest={(slot) => setDeleteSlot(slot)}
            />
          ))}
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteSlot)}
        title={`Remove Poster 0${deleteSlot}?`}
        message="This will remove the uploaded poster images from storage and deactivate this carousel slot."
        confirmLabel="Remove Poster"
        danger
        loading={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteSlot(null)}
      />
    </div>
  );
}

