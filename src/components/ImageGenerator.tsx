import React, { useState } from 'react';
import { GoogleGenAI } from '@google/genai';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Loader2, Image as ImageIcon, Download } from 'lucide-react';
import { toast } from 'sonner';

export function ImageGenerator() {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    setGeneratedImage(null);

    try {
      // Initialize Gemini API
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      const response = await ai.models.generateContent({
        model: 'gemini-3.1-flash-image-preview',
        contents: {
          parts: [
            { text: prompt },
          ],
        },
        config: {
          imageConfig: {
            aspectRatio: "16:9",
            imageSize: "1K"
          }
        },
      });

      let foundImage = false;
      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          const base64EncodeString = part.inlineData.data;
          const imageUrl = `data:${part.inlineData.mimeType || 'image/png'};base64,${base64EncodeString}`;
          setGeneratedImage(imageUrl);
          foundImage = true;
          toast.success('Image generated successfully!');
          break;
        }
      }

      if (!foundImage) {
        toast.error('Failed to generate image. Please try a different prompt.');
      }

    } catch (error) {
      console.error('Error generating image:', error);
      toast.error(error instanceof Error ? error.message : 'An error occurred while generating the image.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="border-stone-200">
      <CardHeader>
        <CardTitle className="font-serif text-2xl flex items-center gap-2">
          <ImageIcon className="h-6 w-6 text-stone-700" />
          AI Image Generator
        </CardTitle>
        <CardDescription>
          Generate custom images for events and sermons using Gemini AI.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleGenerate} className="space-y-4 mb-8">
          <div className="space-y-2">
            <Label htmlFor="prompt">Image Prompt</Label>
            <div className="flex gap-2">
              <Input
                id="prompt"
                placeholder="e.g., A peaceful church interior with stained glass windows, warm sunlight"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                disabled={loading}
                className="flex-1"
              />
              <Button type="submit" disabled={loading || !prompt.trim()} className="bg-stone-900 text-white">
                {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                Generate
              </Button>
            </div>
          </div>
        </form>

        {generatedImage && (
          <div className="space-y-4">
            <div className="rounded-lg overflow-hidden border border-stone-200 bg-stone-50">
              <img src={generatedImage} alt="Generated" className="w-full h-auto object-contain max-h-[500px]" />
            </div>
            <div className="flex justify-end">
              <Button variant="outline" onClick={() => {
                const a = document.createElement('a');
                a.href = generatedImage;
                a.download = "generated-church-image.png";
                a.click();
              }}>
                <Download className="h-4 w-4 mr-2" />
                Download Image
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
