import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import AttendeeTable from '../components/dashboard/AttendeeTable';
import { getAttendees, getEvent } from '../api/events';

const ManageAttendees = () => {
  const { id } = useParams();
  const [attendees, setAttendees] = useState([]);
  const [event, setEvent] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [eventRes, attendeesRes] = await Promise.all([
          getEvent(id),
          getAttendees(id)
        ]);
        setEvent(eventRes.data);
        setAttendees(attendeesRes.data.attendees);
        setAttendees(attendeesRes.data.data);
      } catch (error) {
        console.error('Failed to fetch data', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [id]);

  return (
    <div className="space-y-6">
      <div>
        <p className="eyebrow text-coral-600 mb-2">People coming along</p><h1 className="display-font text-3xl font-bold text-ink">Manage attendees</h1>
        <p className="text-slate-500 mt-1">{event?.title}</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-ink/10 overflow-hidden">
        <AttendeeTable attendees={attendees} isLoading={isLoading} />
      </div>
    </div>
  );
};

export default ManageAttendees;
