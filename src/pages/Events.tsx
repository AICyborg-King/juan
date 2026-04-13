import React, { useEffect, useState } from 'react';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase';
import { handleFirestoreError, OperationType } from '../lib/firestoreError';
import { format } from 'date-fns';
import { Calendar, MapPin } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';

interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  imageUrl?: string;
}

export function Events() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'events'), orderBy('date', 'asc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const eventsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Event[];
      
      // Filter out past events
      const upcoming = eventsData.filter(e => new Date(e.date) >= new Date());
      setEvents(upcoming);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'events');
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif font-medium mb-6 text-stone-900">
            Upcoming Events
          </h1>
          <p className="text-lg text-stone-600">
            Join us for fellowship, worship, and community service. There's always something happening at Grace Fellowship.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-stone-900"></div>
          </div>
        ) : events.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl border border-stone-200">
            <Calendar className="h-12 w-12 text-stone-300 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-stone-900 mb-2">No upcoming events</h3>
            <p className="text-stone-500">Check back later for new events.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event) => (
              <Card key={event.id} className="overflow-hidden border-stone-200">
                {event.imageUrl && (
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={event.imageUrl} 
                      alt={event.title} 
                      className="w-full h-full object-cover transition-transform hover:scale-105 duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                )}
                <CardHeader>
                  <div className="text-sm font-medium text-stone-500 mb-2 flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    {format(new Date(event.date), 'MMMM d, yyyy • h:mm a')}
                  </div>
                  <CardTitle className="font-serif text-xl">{event.title}</CardTitle>
                  <div className="text-sm text-stone-500 flex items-center gap-2 mt-2">
                    <MapPin className="h-4 w-4" />
                    {event.location}
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-stone-600 line-clamp-3">{event.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
