"use client";

import React, { useState } from "react";

const tabsData = [
  {
    id: "high-school",
    label: "High School Student",
    content: (
      <div className="space-y-4">
        <h3 className="text-xl text-center font-bold text-[#001D5C]">
          YEP Fall Incubator
        </h3>
        <p className="text-gray-600 leading-relaxed">
          Lorem Ipsum
        </p>
      </div>
    ),
  },
  {
    id: "college",
    label: "College Student",
    content: (
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-[#001D5C]">
          The YEP Team
        </h3>
        <p className="text-gray-600 leading-relaxed">
          Lorem Ipsum
        </p>
      </div>
    ),
  },
];

export default function Tabs() {
  const [activeTab, setActiveTab] = useState(tabsData[0].id);

  return (
    <div className="w-full max-w-4xl mx-auto mt-8 px-4">
      {/* Header & Large Folder-Style Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <h2 className="text-3xl font-extrabold text-[#001D5C] pb-3 sm:pb-0">
          I am a...
        </h2>

        {/* Tab Buttons Container */}
        <div className="flex space-x-0" role="tablist" aria-label="Student Types">
          {tabsData.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`tab-${tab.id}`}
                role="tab"
                aria-selected={isActive}
                aria-controls={`panel-${tab.id}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                className={`py-3.5 px-6 text-lg font-bold rounded-t-xl transition-all duration-150 focus:outline-none border-b-2 border-gray-200 -mb-0.5 ${
                  isActive
                    ? "bg-[#1B2A6B] text-white shadow-sm"
                    : "bg-white text-[#1B2A6B] hover:bg-gray-200 hover:text-gray-700"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Seamless Tab Panel */}
      <div className="pt-8">
        {tabsData.map((tab) => {
          const isActive = activeTab === tab.id;
          if (!isActive) return null;

          return (
            <div
              key={tab.id}
              id={`panel-${tab.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${tab.id}`}
            >
              {tab.content}
            </div>
          );
        })}
      </div>
    </div>
  );
}