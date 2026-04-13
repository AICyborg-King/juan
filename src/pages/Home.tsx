import React from 'react';
import { Button } from '../components/ui/button';
import { Link, useNavigate } from 'react-router-dom';
import { Calendar, Clock, MapPin, Video } from 'lucide-react';

export function Home() {
  const navigate = useNavigate();

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1438032005730-c779502df39b?q=80&w=2071&auto=format&fit=crop" 
            alt="Church interior" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-stone-900/60 mix-blend-multiply" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <h1 className="font-serif text-5xl md:text-7xl font-medium mb-6 tracking-tight">
            Welcome Home
          </h1>
          <p className="text-lg md:text-xl text-stone-200 mb-10 max-w-2xl mx-auto font-light">
            A community of faith, hope, and love. Join us as we grow together and serve our city.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="bg-white text-stone-900 hover:bg-stone-100 w-full sm:w-auto" onClick={() => navigate('/events')}>
              Plan a Visit
            </Button>
            <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10 w-full sm:w-auto" onClick={() => navigate('/sermons')}>
              Watch Latest Sermon
            </Button>
          </div>
        </div>
      </section>

      {/* Service Times */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div className="flex flex-col items-center">
              <div className="h-16 w-16 rounded-full bg-stone-100 flex items-center justify-center mb-6">
                <Clock className="h-8 w-8 text-stone-700" />
              </div>
              <h3 className="text-xl font-serif font-medium mb-2">Service Times</h3>
              <p className="text-stone-600">Sundays at 9:00 AM & 11:00 AM</p>
              <p className="text-stone-600">Wednesdays at 7:00 PM</p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="h-16 w-16 rounded-full bg-stone-100 flex items-center justify-center mb-6">
                <MapPin className="h-8 w-8 text-stone-700" />
              </div>
              <h3 className="text-xl font-serif font-medium mb-2">Location</h3>
              <p className="text-stone-600">123 Faith Avenue</p>
              <p className="text-stone-600">Cityville, ST 12345</p>
            </div>

            <div className="flex flex-col items-center">
              <div className="h-16 w-16 rounded-full bg-stone-100 flex items-center justify-center mb-6">
                <Video className="h-8 w-8 text-stone-700" />
              </div>
              <h3 className="text-xl font-serif font-medium mb-2">Watch Online</h3>
              <p className="text-stone-600 mb-4">Can't make it in person? Join our live stream.</p>
              <Button variant="link" className="text-stone-900" onClick={() => navigate('/sermons')}>
                Go to Stream &rarr;
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Welcome Message */}
      <section className="py-24 bg-stone-100">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-medium mb-6 text-stone-900">
              A Place for You
            </h2>
            <p className="text-lg text-stone-600 leading-relaxed mb-8">
              Whether you're exploring faith for the first time, or looking for a church to call home, 
              you are welcome here. We believe that church is more than just a Sunday service—it's a 
              family. Come exactly as you are.
            </p>
            <Button variant="outline" onClick={() => navigate('/about')}>
              Learn More About Us
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
