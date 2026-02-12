'use client';

import React from "react"

import { useState, useEffect } from 'react';
import Image from 'next/image';

interface Photo {
  id: string;
  src: string;
  caption: string;
  date: string;
}

export default function PhotoAlbum() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [caption, setCaption] = useState('');
  const [fileInput, setFileInput] = useState<HTMLInputElement | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('photos');
    if (saved) setPhotos(JSON.parse(saved));
  }, []);

  const savePhotos = (newPhotos: Photo[]) => {
    setPhotos(newPhotos);
    localStorage.setItem('photos', JSON.stringify(newPhotos));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const src = event.target?.result as string;
        const newPhoto: Photo = {
          id: Date.now().toString(),
          src,
          caption,
          date: new Date().toISOString().split('T')[0],
        };
        savePhotos([newPhoto, ...photos]);
        setCaption('');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDeletePhoto = (id: string) => {
    savePhotos(photos.filter((p) => p.id !== id));
    setSelectedPhoto(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-light text-foreground mb-2">Photo Album</h2>
        <p className="text-muted-foreground">
          A visual collection of our favorite moments together
        </p>
      </div>

      {/* Upload Section */}
      <div className="bg-card rounded-lg p-6 border-2 border-dashed border-border text-center space-y-4">
        <div className="text-4xl">📸</div>
        <div>
          <p className="text-foreground font-medium mb-1">Add a new photo</p>
          <p className="text-sm text-muted-foreground mb-4">Click to upload and add a caption</p>
        </div>
        <input
          ref={fileInput}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Add a caption (optional)"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            className="flex-1 px-4 py-2 bg-secondary border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <button
            onClick={() => fileInput?.click()}
            className="bg-primary text-primary-foreground px-6 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity"
          >
            Choose Photo
          </button>
        </div>
      </div>

      {/* Photos Grid */}
      <div>
        <h3 className="text-lg font-medium text-foreground mb-4">Our Gallery</h3>
        {photos.length === 0 ? (
          <div className="text-center py-12 bg-card rounded-lg border border-border">
            <p className="text-muted-foreground">No photos yet. Start uploading our memories!</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {photos.map((photo) => (
              <div
                key={photo.id}
                className="relative group cursor-pointer rounded-lg overflow-hidden bg-secondary"
                onClick={() => setSelectedPhoto(photo)}
              >
                <div className="relative w-full h-48">
                  <img
                    src={photo.src || "/placeholder.svg"}
                    alt={photo.caption}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeletePhoto(photo.id);
                    }}
                    className="bg-destructive text-white px-3 py-1 rounded text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Photo Modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="bg-card rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full h-96">
              <img
                src={selectedPhoto.src || "/placeholder.svg"}
                alt={selectedPhoto.caption}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="p-4 space-y-3">
              <p className="text-sm text-muted-foreground">{selectedPhoto.date}</p>
              <p className="text-foreground">{selectedPhoto.caption}</p>
              <div className="flex gap-2">
                <button
                  onClick={() => setSelectedPhoto(null)}
                  className="flex-1 bg-secondary text-secondary-foreground py-2 rounded-lg hover:opacity-90 transition-opacity"
                >
                  Close
                </button>
                <button
                  onClick={() => handleDeletePhoto(selectedPhoto.id)}
                  className="bg-destructive text-white px-4 py-2 rounded-lg hover:opacity-90 transition-opacity"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
