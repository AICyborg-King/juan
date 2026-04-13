import React, { useEffect, useState } from 'react';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase';
import { handleFirestoreError, OperationType } from '../lib/firestoreError';
import { format } from 'date-fns';
import { PlayCircle, User } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';

interface Sermon {
  id: string;
  title: string;
  speaker: string;
  date: string;
  videoUrl?: string;
  description?: string;
}

export function Sermons() {
  const [sermons, setSermons] = useState<Sermon[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'sermons'), orderBy('date', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const sermonsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Sermon[];
      
      setSermons(sermonsData);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'sermons');
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="py-16 bg-stone-50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif font-medium mb-6 text-stone-900">
            Sermon Archive
          </h1>
          <p className="text-lg text-stone-600">
            Catch up on recent messages or re-watch your favorites.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-stone-900"></div>
          </div>
        ) : sermons.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl border border-stone-200">
            <PlayCircle className="h-12 w-12 text-stone-300 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-stone-900 mb-2">No sermons available</h3>
            <p className="text-stone-500">Check back later for new messages.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sermons.map((sermon) => (
              <Card key={sermon.id} className="flex flex-col border-stone-200">
                <div className="aspect-video bg-stone-900 relative flex items-center justify-center group overflow-hidden rounded-t-xl">
                  {sermon.videoUrl ? (
                    <>
                      <img 
                        src={`https://picsum.photos/seed/${sermon.id}/800/450?blur=2`} 
                        alt="Sermon thumbnail" 
                        className="absolute inset-0 w-full h-full object-cover opacity-60 transition-opacity group-hover:opacity-40"
                        referrerPolicy="no-referrer"
                      />
                      <a href={sermon.videoUrl} target="_blank" rel="noreferrer" className="z-10 text-white opacity-80 group-hover:opacity-100 transition-opacity group-hover:scale-110 duration-300">
                        <PlayCircle className="h-16 w-16" />
                      </a>
                    </>
                  ) : (
                    <div className="text-stone-500 flex flex-col items-center">
                      <PlayCircle className="h-12 w-12 mb-2 opacity-50" />
                      <span className="text-sm">Audio only</span>
                    </div>
                  )}
                </div>
                <CardHeader>
                  <div className="text-sm font-medium text-stone-500 mb-2">
                    {format(new Date(sermon.date), 'MMMM d, yyyy')}
                  </div>
                  <CardTitle className="font-serif text-xl leading-tight">{sermon.title}</CardTitle>
                  <div className="text-sm text-stone-600 flex items-center gap-2 mt-2">
                    <User className="h-4 w-4" />
                    {sermon.speaker}
                  </div>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  {sermon.description && (
                    <p className="text-stone-600 line-clamp-2 mb-4 flex-1">{sermon.description}</p>
                  )}
                  {sermon.videoUrl && (
                    <Button variant="outline" className="w-full mt-auto" onClick={() => window.open(sermon.videoUrl, '_blank', 'noopener,noreferrer')}>
                      Watch Message
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
