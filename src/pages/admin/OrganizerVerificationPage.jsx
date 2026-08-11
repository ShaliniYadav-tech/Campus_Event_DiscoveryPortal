import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { Badge } from '../../components/common/Badge';
import { UserCheck, CheckCircle2, XCircle, ShieldAlert } from 'lucide-react';

export const OrganizerVerificationPage = () => {
  const { users, setUsers } = useAuth();
  const { updateOrganizerStatus } = useAppData();

  const organizers = users.filter(u => u.role === 'organizer');

  const handleVerify = (orgId) => {
    updateOrganizerStatus(orgId, 'verified');
    setUsers(prev => prev.map(u => u.id === orgId ? { ...u, verificationStatus: 'verified' } : u));
  };

  const handleReject = (orgId) => {
    updateOrganizerStatus(orgId, 'rejected');
    setUsers(prev => prev.map(u => u.id === orgId ? { ...u, verificationStatus: 'rejected' } : u));
  };

  return (
    <div className="space-y-6">
      
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">Organizer Verification Applications</h1>
        <p className="text-xs text-slate-500">Approve, reject or suspend campus student clubs & organizer accounts.</p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase font-semibold border-b border-slate-200">
              <tr>
                <th className="py-3.5 px-4">Organization / Club Name</th>
                <th className="py-3.5 px-4">Contact Email</th>
                <th className="py-3.5 px-4">Department</th>
                <th className="py-3.5 px-4">Verification Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {organizers.map(org => (
                <tr key={org.id} className="hover:bg-slate-50">
                  <td className="py-3.5 px-4 font-bold text-slate-900">
                    {org.organizationName || org.name}
                  </td>
                  <td className="py-3.5 px-4 text-slate-600">{org.email}</td>
                  <td className="py-3.5 px-4 text-slate-600">{org.department}</td>
                  <td className="py-3.5 px-4">
                    <Badge variant={
                      org.verificationStatus === 'verified' ? 'success' :
                      org.verificationStatus === 'rejected' ? 'danger' : 'warning'
                    }>
                      {org.verificationStatus || 'pending'}
                    </Badge>
                  </td>
                  <td className="py-3.5 px-4 text-right space-x-2">
                    {org.verificationStatus !== 'verified' && (
                      <button
                        onClick={() => handleVerify(org.id)}
                        className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] rounded-lg"
                      >
                        Approve & Verify
                      </button>
                    )}
                    {org.verificationStatus !== 'rejected' && (
                      <button
                        onClick={() => handleReject(org.id)}
                        className="px-3 py-1 bg-rose-100 hover:bg-rose-200 text-rose-700 font-bold text-[11px] rounded-lg"
                      >
                        Reject
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
