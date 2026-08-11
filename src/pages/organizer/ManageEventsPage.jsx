import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppData } from '../../context/AppDataContext';
import { Badge } from '../../components/common/Badge';
import { PlusCircle, Edit3, Trash2, Megaphone, QrCode, Eye, CheckCircle2 } from 'lucide-react';

export const ManageEventsPage = () => {
  const { events, setEvents, updateEventStatus } = useAppData();
  const [filterStatus, setFilterStatus] = useState('All');

  const filteredEvents = events.filter(e => filterStatus === 'All' || e.status === filterStatus);

  const togglePublish = (eventId, currentStatus) => {
    const nextStatus = currentStatus === 'Published' ? 'Draft' : 'Published';
    updateEventStatus(eventId, nextStatus);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Manage Campus Events</h1>
          <p className="text-xs text-slate-500">Edit, publish/unpublish, duplicate or inspect live attendance for events.</p>
        </div>

        <Link
          to="/organizer/create-event"
          className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center space-x-1.5 transition-colors self-start"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Create New Event</span>
        </Link>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center space-x-2 border-b border-slate-200">
        {['All', 'Published', 'Draft', 'Completed'].map(st => (
          <button
            key={st}
            onClick={() => setFilterStatus(st)}
            className={`pb-3 px-4 text-xs font-bold transition-all border-b-2 ${
              filterStatus === st ? 'border-brand-600 text-brand-600' : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            {st} ({st === 'All' ? events.length : events.filter(e => e.status === st).length})
          </button>
        ))}
      </div>

      {/* Events Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase font-semibold border-b border-slate-200">
              <tr>
                <th className="py-3.5 px-4">Event Info</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Date & Venue</th>
                <th className="py-3.5 px-4">Capacity</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredEvents.map(evt => (
                <tr key={evt.id} className="hover:bg-slate-50">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center space-x-3">
                      <img src={evt.banner} alt={evt.title} className="w-10 h-10 rounded-lg object-cover" />
                      <div>
                        <p className="font-bold text-slate-900 line-clamp-1">{evt.title}</p>
                        <p className="text-[10px] text-slate-400">ID: {evt.id}</p>
                      </div>
                    </div>
                  </td>

                  <td className="py-3.5 px-4">
                    <span className="px-2 py-0.5 text-[10px] font-bold bg-slate-100 text-slate-700 rounded">
                      {evt.category}
                    </span>
                  </td>

                  <td className="py-3.5 px-4">
                    <p className="text-slate-900 font-semibold">{evt.date}</p>
                    <p className="text-[10px] text-slate-400 truncate max-w-[150px]">{evt.venue}</p>
                  </td>

                  <td className="py-3.5 px-4">
                    <span className="font-bold text-brand-700">{evt.registeredCount}</span> / {evt.capacity}
                  </td>

                  <td className="py-3.5 px-4">
                    <Badge variant={evt.status === 'Published' ? 'success' : 'warning'}>
                      {evt.status}
                    </Badge>
                  </td>

                  <td className="py-3.5 px-4 text-right space-x-3">
                    <button
                      onClick={() => togglePublish(evt.id, evt.status)}
                      className={`text-xs font-bold ${evt.status === 'Published' ? 'text-amber-600' : 'text-emerald-600'}`}
                    >
                      {evt.status === 'Published' ? 'Unpublish' : 'Publish'}
                    </button>

                    <Link to={`/event/${evt.id}`} className="text-slate-600 hover:text-brand-600 font-bold">
                      View
                    </Link>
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
