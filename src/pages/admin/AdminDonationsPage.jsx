import { useEffect, useState } from 'react';
import { Download, Eye, Printer, Search, X } from 'lucide-react';
import { adminApi } from '../../api/adminApi.js';
import { FOUNDATION } from '../../data/foundation.js';

function escapeHtml(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function openReceiptWindow(d) {
  const win = window.open('', '_blank', 'width=820,height=920');
  if (!win) return;

  const amountFormatted = `₹${Number(d.amount || 0).toLocaleString('en-IN')}`;
  const issuedDate = new Date(d.verifiedAt || d.updatedAt || d.createdAt || Date.now()).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
  const origin = window.location.origin;

  const html = `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Receipt - ${escapeHtml(d.donationReference)}</title>
  <style>
    * { box-sizing: border-box; }
    body { font-family: 'Segoe UI', Arial, sans-serif; color: #18251e; margin: 0; padding: 32px; background: #f7f7ef; }
    .sheet { max-width: 720px; margin: 0 auto; background: #fff; border: 2px solid #12372b; border-radius: 12px; padding: 32px; }
    .header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #e5bc46; padding-bottom: 20px; gap: 16px; }
    .brand { display: flex; align-items: center; gap: 14px; }
    .brand img { width: 56px; height: 56px; border-radius: 8px; object-fit: contain; background: #000; }
    .brand h1 { margin: 0; font-size: 20px; color: #12372b; }
    .brand p { margin: 3px 0 0; font-size: 12px; color: #52635a; }
    .badge { text-align: right; }
    .badge span { display: inline-block; background: #12372b; color: #e5bc46; font-size: 11px; font-weight: 700; letter-spacing: 1px; padding: 5px 10px; border-radius: 999px; }
    .badge div { margin-top: 6px; font-size: 12px; color: #52635a; }
    .title-row { display: flex; justify-content: space-between; align-items: center; margin: 22px 0 16px; }
    .title-row h2 { margin: 0; font-size: 18px; color: #12372b; text-transform: uppercase; letter-spacing: 0.8px; }
    .amount-box { background: #f7f7ef; border: 1px solid #d7dfd9; border-radius: 8px; padding: 14px 18px; margin-bottom: 20px; display: flex; justify-content: space-between; align-items: center; }
    .amount-box .lbl { font-size: 12px; text-transform: uppercase; color: #52635a; font-weight: 600; }
    .amount-box .val { font-size: 26px; font-weight: 700; color: #12372b; }
    table { width: 100%; border-collapse: collapse; font-size: 13px; }
    td { padding: 9px 6px; border-bottom: 1px solid #edf1ee; vertical-align: top; }
    td.k { width: 38%; color: #52635a; font-weight: 600; }
    td.v { color: #18251e; font-weight: 500; }
    .footer { margin-top: 28px; padding-top: 16px; border-top: 1px solid #d7dfd9; display: flex; justify-content: space-between; align-items: flex-end; font-size: 11px; color: #52635a; gap: 16px; }
    .sig { text-align: right; }
    .sig strong { display: block; color: #12372b; font-size: 12px; }
    .actions { max-width: 720px; margin: 16px auto 0; text-align: right; }
    .actions button { background: #12372b; color: #fff; border: none; padding: 10px 18px; border-radius: 6px; font-size: 13px; font-weight: 600; cursor: pointer; }
    @media print { body { background: #fff; padding: 0; } .actions { display: none; } .sheet { border: 1px solid #12372b; } }
  </style>
</head>
<body>
  <div class="sheet">
    <div class="header">
      <div class="brand">
        <img src="${origin}/logo.webp" alt="Logo" />
        <div>
          <h1>${escapeHtml(FOUNDATION.name)}</h1>
          <p>${escapeHtml(FOUNDATION.legalType)} • ${escapeHtml(FOUNDATION.location)}</p>
          <p>${escapeHtml(FOUNDATION.email)} • ${escapeHtml(FOUNDATION.phoneDisplay)}</p>
        </div>
      </div>
      <div class="badge">
        <span>VERIFIED RECEIPT</span>
        <div>Ref: <strong>${escapeHtml(d.donationReference)}</strong></div>
        <div>Date: ${escapeHtml(issuedDate)}</div>
      </div>
    </div>

    <div class="title-row">
      <h2>Donation Receipt / Invoice</h2>
      <span style="font-size:12px;color:#12372b;font-weight:600;">Status: Verified</span>
    </div>

    <div class="amount-box">
      <div class="lbl">Verified Contribution Amount</div>
      <div class="val">${escapeHtml(amountFormatted)}</div>
    </div>

    <table>
      <tr><td class="k">Donor Name</td><td class="v">${escapeHtml(d.fullName)}</td></tr>
      <tr><td class="k">Email Address</td><td class="v">${escapeHtml(d.email)}</td></tr>
      <tr><td class="k">WhatsApp / Mobile</td><td class="v">${escapeHtml(d.mobileNumber)}</td></tr>
      <tr><td class="k">PAN Number</td><td class="v">${escapeHtml(d.panNumber || d.maskedPan)}</td></tr>
      <tr><td class="k">Purpose</td><td class="v">${escapeHtml(d.purpose)}</td></tr>
      <tr><td class="k">UTR / Transaction Reference</td><td class="v">${escapeHtml(d.utrNumber || '—')}</td></tr>
      ${d.address ? `<tr><td class="k">Address</td><td class="v">${escapeHtml(d.address)}</td></tr>` : ''}
    </table>

    <div class="footer">
      <div>
        <div>Thank you for supporting ${escapeHtml(FOUNDATION.name)}.</div>
        <div style="margin-top:4px;">This is a computer-generated receipt issued upon bank verification.</div>
      </div>
      <div className="sig" style="text-align:right;">
        <strong>For ${escapeHtml(FOUNDATION.name)}</strong>
        <div>Authorised Signatory</div>
      </div>
    </div>
  </div>
  <div class="actions">
    <button onclick="window.print()">Print / Save as PDF</button>
  </div>
</body>
</html>`;

  win.document.open();
  win.document.write(html);
  win.document.close();
}

export function AdminDonationsPage() {
  const [donations, setDonations] = useState([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [updating, setUpdating] = useState(false);

  const load = () => {
    setLoading(true);
    adminApi
      .getDonations({ search, status, from, to })
      .then((d) => setDonations(d.donations || []))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, [status]);

  const handleStatusUpdate = async (id, nextStatus) => {
    setUpdating(true);
    try {
      const res = await adminApi.updateDonationStatus(id, {
        paymentStatus: nextStatus,
        rejectionReason: nextStatus === 'Rejected' ? rejectionReason : '',
      });
      setSelected(res.donation);
      setRejectionReason('');
      load();
    } finally {
      setUpdating(false);
    }
  };

  const exportUrl = `${import.meta.env.VITE_API_BASE_URL || '/api'}/admin/donations?format=csv&search=${encodeURIComponent(
    search
  )}&status=${encodeURIComponent(status)}&from=${encodeURIComponent(from)}&to=${encodeURIComponent(
    to
  )}`;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-forest">Donations</h1>
          <p className="mt-1 text-sm text-muted">
            Verify UPI UTR references against bank statements before marking Verified.
          </p>
        </div>
        <a href={exportUrl} className="btn-outline text-xs">
          <Download className="h-4 w-4" />
          Export Secure CSV (Masked PAN)
        </a>
      </div>

      <div className="grid gap-3 md:grid-cols-5">
        <div className="relative md:col-span-2">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && load()}
            placeholder="Search Ref, Name, Email, UTR..."
            className="w-full rounded-md border border-forest/20 bg-white py-2 pl-9 pr-3 text-sm"
          />
        </div>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-md border border-forest/20 bg-white px-3 py-2 text-sm"
        >
          <option value="">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="Submitted for Verification">Submitted for Verification</option>
          <option value="Verified">Verified</option>
          <option value="Rejected">Rejected</option>
          <option value="Cancelled">Cancelled</option>
        </select>
        <input
          type="date"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          className="rounded-md border border-forest/20 bg-white px-3 py-2 text-sm"
        />
        <div className="flex gap-2">
          <input
            type="date"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            className="w-full rounded-md border border-forest/20 bg-white px-3 py-2 text-sm"
          />
          <button type="button" onClick={load} className="btn-primary text-xs">
            Go
          </button>
        </div>
      </div>

      {loading ? (
        <div className="text-sm text-muted">Loading donations...</div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-forest/15 bg-white">
          <table className="min-w-full divide-y divide-forest/10 text-left text-sm">
            <thead className="bg-ivory text-xs font-semibold uppercase text-forest">
              <tr>
                <th className="px-4 py-3">Reference</th>
                <th className="px-4 py-3">Donor</th>
                <th className="px-4 py-3">PAN Number</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">UTR</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-forest/10">
              {donations.map((d) => (
                <tr key={d._id} className="hover:bg-ivory/40">
                  <td className="px-4 py-3 font-mono text-xs font-semibold text-forest">
                    {d.donationReference}
                  </td>
                  <td className="px-4 py-3 text-xs">
                    <div className="font-medium text-ink">{d.fullName}</div>
                    <div className="text-muted">{d.mobileNumber}</div>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-ink">
                    {d.panNumber || d.maskedPan}
                  </td>
                  <td className="px-4 py-3 font-semibold text-forest">
                    ₹{Number(d.amount).toLocaleString('en-IN')}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-muted">
                    {d.utrNumber || '—'}
                  </td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-ivory px-2.5 py-0.5 text-xs font-medium text-forest">
                      {d.paymentStatus}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-2">
                      {d.paymentStatus === 'Verified' && (
                        <button
                          type="button"
                          onClick={() => openReceiptWindow(d)}
                          className="inline-flex items-center gap-1 rounded border border-gold bg-gold/20 px-2.5 py-1 text-xs font-semibold text-forest hover:bg-gold/35"
                        >
                          <Printer className="h-3.5 w-3.5" />
                          Receipt
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setSelected(d)}
                        className="inline-flex items-center gap-1 rounded border border-forest/20 px-2.5 py-1 text-xs font-medium text-forest hover:bg-ivory"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Inspect
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-forest/10 pb-3">
              <h2 className="font-serif text-xl font-semibold text-forest">
                {selected.donationReference}
              </h2>
              <button type="button" onClick={() => setSelected(null)}>
                <X className="h-5 w-5 text-muted" />
              </button>
            </div>

            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted">Donor</dt>
                <dd className="font-medium">{selected.fullName}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Email</dt>
                <dd>{selected.email}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Mobile</dt>
                <dd>{selected.mobileNumber}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">PAN Number</dt>
                <dd className="font-mono">{selected.panNumber || selected.maskedPan}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Amount</dt>
                <dd className="font-bold text-forest">
                  ₹{Number(selected.amount).toLocaleString('en-IN')}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Purpose</dt>
                <dd>{selected.purpose}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">UTR Reference</dt>
                <dd className="font-mono">{selected.utrNumber || 'Not submitted'}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Status</dt>
                <dd className="font-semibold text-forest">{selected.paymentStatus}</dd>
              </div>
            </dl>

            {selected.paymentScreenshotUrl && (
              <div className="mt-4">
                <div className="text-xs font-semibold uppercase text-muted">
                  Uploaded Payment Screenshot
                </div>
                <img
                  src={selected.paymentScreenshotUrl}
                  alt="Payment screenshot"
                  className="mt-2 max-h-56 w-auto rounded border border-forest/15 object-contain"
                />
              </div>
            )}

            <div className="mt-6 space-y-3 border-t border-forest/10 pt-4">
              {selected.paymentStatus === 'Verified' && (
                <button
                  type="button"
                  onClick={() => openReceiptWindow(selected)}
                  className="btn-gold w-full"
                >
                  <Printer className="h-4 w-4" />
                  Print / Download Official Receipt
                </button>
              )}
              <button
                type="button"
                disabled={updating}
                onClick={() => handleStatusUpdate(selected._id, 'Verified')}
                className="btn-primary w-full"
              >
                Mark as Verified (After Bank Check)
              </button>

              <div className="space-y-2">
                <input
                  type="text"
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  placeholder="Rejection reason (required to reject)..."
                  className="w-full rounded border border-forest/25 px-3 py-2 text-xs"
                />
                <button
                  type="button"
                  disabled={updating || !rejectionReason.trim()}
                  onClick={() => handleStatusUpdate(selected._id, 'Rejected')}
                  className="w-full rounded-md bg-red-700 px-4 py-2 text-xs font-medium text-white hover:bg-red-800 disabled:opacity-40"
                >
                  Reject Submission
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

