import React from 'react';
import { useAppData } from '../../context/AppDataContext';
import { Badge } from '../../components/common/Badge';
import { CheckSquare, CheckCircle2, XCircle } from 'lucide-react';

export const EventModerationPage = () => {
  const { events, updateEventStatus } = useAppData();

  return (
    <div className="space-y-6">
      
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">Event Moderation Queue</h1>
        <p className="text-xs text-slate-500">Review submitted campus events prior to public broadcasting on student feeds.</p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase font-semibold border-b border-slate-200">
              <tr>
                <th className="py-3.5 px-4">Event Title</th>
                <th className="py-3.5 px-4">Organizer</th>
                <th className="py-3.5 px-4">Category & Date</th>
                <th className="py-3.5 px-4">Moderation Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {events.map(evt => (
                <tr key={evt.id} className="hover:bg-slate-50">
                  <td className="py-3.5 px-4 font-bold text-slate-900">{evt.title}</td>
                  <td className="py-3.5 px-4 text-slate-600">{evt.organizerName}</td>
                  <td className="py-3.5 px-4">
                    <span className="font-semibold text-slate-900">{evt.category}</span>
                    <span className="text-[10px] text-slate-400 block">{evt.date}</span>
                  </td>
                  <td className="py-3.5 px-4">
                    <Badge variant={evt.status === 'Published' ? 'success' : 'warning'}>
                      {evt.status}
                    </Badge>
                  </td>
                  <td className="py-3.5 px-4 text-right space-x-2">
                    {evt.status !== 'Published' ? (
                      <button
                        onClick={() => updateEventStatus(evt.id, 'Published')}
                        className="px-3 py-1 bg-emerald-600 text-white font-bold text-[11px] rounded-lg"
                      >
                        Approve & Publish
                      </button>
                    ) : (
                      <button
                        onClick={() => updateEventStatus(evt.id, 'Draft')}
                        className="px-3 py-1 bg-rose-100 text-rose-700 font-bold text-[11px] rounded-lg"
                      >
                        Remove Event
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
