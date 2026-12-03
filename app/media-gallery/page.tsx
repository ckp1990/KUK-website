"use client";

import { useState } from "react";
import Image from "next/image";
import { Play, Mic } from "lucide-react";
import { tabs, photos, audioItems, videoItems } from "@/lib/data/media";

export default function MediaGallery() {
  const [activeTab, setActiveTab] = useState("photos");

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 text-primary border-b pb-4">Media Gallery</h1>

      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Media gallery categories"
        className="flex space-x-4 mb-8 border-b border-gray-200 overflow-x-auto"
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={activeTab === tab.id}
            aria-controls={`panel-${tab.id}`}
            onClick={() => setActiveTab(tab.id)}
            className={`py-3 px-6 font-medium text-lg transition-colors border-b-2 whitespace-nowrap cursor-pointer ${
              activeTab === tab.id
                ? "border-primary text-primary"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="min-h-[400px]">
        {activeTab === "photos" && (
          <div
            role="tabpanel"
            id="panel-photos"
            aria-labelledby="tab-photos"
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
          >
            {photos.map((img) => (
              <div key={img.src} className="relative group overflow-hidden rounded-lg shadow-lg">
                <div className="relative h-64 w-full">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent md:from-transparent md:bg-black/0 md:group-hover:bg-black/40 transition-all flex items-end justify-center pb-4 px-3 text-center">
                  <span className="text-white font-medium text-lg opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity md:translate-y-4 md:group-hover:translate-y-0">
                    {img.alt}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "audio" && (
          <div
            role="tabpanel"
            id="panel-audio"
            aria-labelledby="tab-audio"
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
          >
            {audioItems.map((item) => (
              <a
                key={item.title}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block relative group overflow-hidden rounded-lg shadow-lg cursor-pointer bg-white"
              >
                <div className="relative h-64 w-full">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/40 transition-all">
                    <div className="bg-white rounded-full p-4 shadow-lg transform group-hover:scale-110 transition-transform">
                        <Mic className="w-8 h-8 text-primary" />
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-lg text-gray-800 mb-1 group-hover:text-primary transition-colors">{item.title}</h3>
                  <p className="text-gray-500 text-sm flex items-center gap-1">Duration: {item.duration}</p>
                </div>
              </a>
            ))}
          </div>
        )}

        {activeTab === "video" && (
          <div
            role="tabpanel"
            id="panel-video"
            aria-labelledby="tab-video"
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
          >
            {videoItems.map((item) => (
              <a
                key={item.title}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block relative group overflow-hidden rounded-lg shadow-lg cursor-pointer bg-white"
              >
                <div className="relative h-64 w-full">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                   <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/40 transition-all">
                    <div className="bg-white rounded-full p-4 shadow-lg transform group-hover:scale-110 transition-transform">
                        <Play className="w-8 h-8 text-primary ml-1" />
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-lg text-gray-800 mb-1 group-hover:text-primary transition-colors">{item.title}</h3>
                  <p className="text-gray-500 text-sm flex items-center gap-1">Duration: {item.duration}</p>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
