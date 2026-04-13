import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Navigate } from 'react-router-dom';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { ImageGenerator } from '../components/ImageGenerator';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Button } from '../components/ui/button';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { handleFirestoreError, OperationType } from '../lib/firestoreError';
import { toast } from 'sonner';

export function Admin() {
  const { user, userData, loading } = useAuth();

  if (loading) {
    return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-stone-900"></div></div>;
  }

  if (!user || userData?.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="py-12 bg-stone-50 min-h-screen">
      <div className="container mx-auto px-4 max-w-5xl">
        <h1 className="text-3xl font-serif font-medium mb-8 text-stone-900">Admin Dashboard</h1>
        
        <Tabs defaultValue="events" className="w-full">
          <TabsList className="mb-8 bg-white border border-stone-200">
            <TabsTrigger value="events">Manage Events</TabsTrigger>
            <TabsTrigger value="sermons">Manage Sermons</TabsTrigger>
            <TabsTrigger value="images">Image Generator</TabsTrigger>
          </TabsList>
          
          <TabsContent value="events">
            <EventForm />
          </TabsContent>
          
          <TabsContent value="sermons">
            <SermonForm />
          </TabsContent>
          
          <TabsContent value="images">
            <ImageGenerator />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

function EventForm() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData(e.currentTarget);
    const title = formData.get('title') as string;
    const description = formData.get('description') as string;
    const date = formData.get('date') as string;
    const time = formData.get('time') as string;
    const location = formData.get('location') as string;
    const imageUrl = formData.get('imageUrl') as string;

    // Combine date and time into ISO string
    const dateTimeString = new Date(`${date}T${time}`).toISOString();

    try {
      const eventId = Date.now().toString();
      await setDoc(doc(db, 'events', eventId), {
        title,
        description,
        date: dateTimeString,
        location,
        imageUrl: imageUrl || null,
        createdAt: new Date().toISOString(),
        createdBy: user?.uid
      });
      toast.success('Event created successfully');
      (e.target as HTMLFormElement).reset();
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'events');
      toast.error('Failed to create event');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="border-stone-200">
      <CardHeader>
        <CardTitle className="font-serif text-2xl">Create New Event</CardTitle>
        <CardDescription>Add a new event to the church calendar.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Event Title</Label>
            <Input id="title" name="title" required />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Input id="date" name="date" type="date" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="time">Time</Label>
              <Input id="time" name="time" type="time" required />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="location">Location</Label>
            <Input id="location" name="location" required defaultValue="123 Faith Avenue, Cityville" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="imageUrl">Image URL (Optional)</Label>
            <Input id="imageUrl" name="imageUrl" placeholder="https://..." />
            <p className="text-xs text-stone-500">You can use the Image Generator tab to create an image and paste the URL here.</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" name="description" rows={4} required />
          </div>

          <Button type="submit" disabled={loading} className="w-full bg-stone-900 text-white">
            {loading ? 'Creating...' : 'Create Event'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

function SermonForm() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData(e.currentTarget);
    const title = formData.get('title') as string;
    const speaker = formData.get('speaker') as string;
    const date = formData.get('date') as string;
    const videoUrl = formData.get('videoUrl') as string;
    const description = formData.get('description') as string;

    const dateTimeString = new Date(`${date}T12:00:00`).toISOString();

    try {
      const sermonId = Date.now().toString();
      await setDoc(doc(db, 'sermons', sermonId), {
        title,
        speaker,
        date: dateTimeString,
        videoUrl: videoUrl || null,
        description: description || null,
        createdAt: new Date().toISOString(),
        createdBy: user?.uid
      });
      toast.success('Sermon added successfully');
      (e.target as HTMLFormElement).reset();
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'sermons');
      toast.error('Failed to add sermon');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="border-stone-200">
      <CardHeader>
        <CardTitle className="font-serif text-2xl">Add Sermon</CardTitle>
        <CardDescription>Upload a new sermon to the archive.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="sermon-title">Sermon Title</Label>
            <Input id="sermon-title" name="title" required />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="speaker">Speaker</Label>
              <Input id="speaker" name="speaker" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="sermon-date">Date Preached</Label>
              <Input id="sermon-date" name="date" type="date" required />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="videoUrl">Video URL (YouTube/Vimeo)</Label>
            <Input id="videoUrl" name="videoUrl" placeholder="https://..." />
          </div>

          <div className="space-y-2">
            <Label htmlFor="sermon-description">Description / Notes</Label>
            <Textarea id="sermon-description" name="description" rows={4} />
          </div>

          <Button type="submit" disabled={loading} className="w-full bg-stone-900 text-white">
            {loading ? 'Adding...' : 'Add Sermon'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
