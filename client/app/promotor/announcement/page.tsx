"use client";

import { useState, useEffect } from "react";

interface Announcement {
  id: number;
  title: string;
  content: string;
  date: string;
  priority: "high" | "normal" | "low";
}

export default function AnnouncementPage() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [selectedAnnouncement, setSelectedAnnouncement] =
    useState<Announcement | null>(null);

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const fetchAnnouncements = async (): Promise<void> => {
    setIsLoading(true);
    setError("");

    try {
      const token = localStorage.getItem("token");
      const response = await fetch("/api/announcements", {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      // Check if response is JSON
      const contentType = response.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        throw new Error("API endpoint not found - using demo data");
      }

      if (!response.ok) {
        throw new Error("Failed to fetch announcements");
      }

      const data = await response.json();
      setAnnouncements(data.announcements || []);
      setError(""); // Clear any previous errors
    } catch (err) {
      console.log("Using demo data:", err);
      // Mock data for demo (API not ready yet)
      setAnnouncements([
        {
          id: 1,
          title: "Weekly Sales Target Update",
          content:
            "New weekly sales target has been set to 150 units. Please ensure all daily tasks are completed on time to meet this goal.",
          date: "2025-01-22",
          priority: "high",
        },
        {
          id: 2,
          title: "Inventory Deadline Reminder",
          content:
            "Please submit your inventory reports by end of day Friday. Late submissions will be flagged.",
          date: "2025-01-21",
          priority: "normal",
        },
        {
          id: 3,
          title: "System Maintenance Notice",
          content:
            "The system will undergo maintenance on Sunday from 2 AM to 4 AM. Please complete all submissions before then.",
          date: "2025-01-20",
          priority: "low",
        },
      ]);
      // Don't show error for demo mode
      // setError('Error: Could not load announcements');
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getPriorityColor = (priority: "high" | "normal" | "low"): string => {
    switch (priority) {
      case "high":
        return "bg-red-200 border-red-600";
      case "normal":
        return "bg-yellow-100 border-yellow-600";
      case "low":
        return "bg-blue-100 border-blue-600";
      default:
        return "bg-gray-100 border-gray-600";
    }
  };

  return (
    <div className=" bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">
              Announcements
            </h1>
            <p className="text-sm text-gray-500">
              Company-wide updates and notices
            </p>
          </div>

          <button
            onClick={fetchAnnouncements}
            className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm
          hover:bg-gray-50 transition disabled:opacity-60"
          >
            Refresh
          </button>
        </header>

        {/* Error */}
        {error && (
          <div className="mb-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Content */}
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm">
          {isLoading ? (
            <div className="p-10 text-center">
              <div className="mx-auto mb-3 h-6 w-6 animate-spin rounded-full border-2 border-gray-300 border-t-gray-900"></div>
              <p className="text-sm text-gray-500">Loading announcements…</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x">
              {/* List */}
              <div className=" overflow-y-auto">
                <div className="px-4 py-3 border-b">
                  <p className="text-sm font-medium text-gray-700">
                    All Announcements ({announcements.length})
                  </p>
                </div>

                {announcements.length === 0 ? (
                  <div className="p-6 text-center text-sm text-gray-500">
                    No announcements available
                  </div>
                ) : (
                  announcements.map((announcement) => (
                    <button
                      key={announcement.id}
                      onClick={() => setSelectedAnnouncement(announcement)}
                      className={`w-full px-4 py-3 text-left border-b transition
                    hover:bg-gray-50
                    ${
                      selectedAnnouncement?.id === announcement.id
                        ? "bg-gray-100"
                        : "bg-white"
                    }`}
                    >
                      <div className="flex items-start gap-3">
                        {/* Priority Dot */}
                        <span
                          className={`mt-2 h-2 w-2 rounded-full
                        ${
                          announcement.priority === "high"
                            ? "bg-red-500"
                            : announcement.priority === "normal"
                              ? "bg-yellow-400"
                              : "bg-blue-500"
                        }`}
                        />

                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">
                            {announcement.title}
                          </p>
                          <p className="text-xs text-gray-500 mt-0.5">
                            {formatDate(announcement.date)}
                          </p>
                        </div>
                      </div>
                    </button>
                  ))
                )}
              </div>

              {/* Details */}
              <div className="overflow-y-auto p-6">
                {selectedAnnouncement ? (
                  <div>
                    {/* Priority */}
                    <span
                      className={`inline-block mb-4 rounded-full px-3 py-1 text-xs font-medium
                    ${
                      selectedAnnouncement.priority === "high"
                        ? "bg-red-100 text-red-700"
                        : selectedAnnouncement.priority === "normal"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-blue-100 text-blue-700"
                    }`}
                    >
                      {selectedAnnouncement.priority} priority
                    </span>

                    {/* Title */}
                    <h2 className="text-xl font-semibold text-gray-900 mb-1">
                      {selectedAnnouncement.title}
                    </h2>

                    {/* Date */}
                    <p className="text-sm text-gray-500 mb-4">
                      Posted on {formatDate(selectedAnnouncement.date)}
                    </p>

                    {/* Content */}
                    <div className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
                      {selectedAnnouncement.content}
                    </div>
                  </div>
                ) : (
                  <div className="flex h-full items-center justify-center text-sm text-gray-500">
                    Select an announcement to view details
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="mt-4 flex items-center justify-between text-xs text-gray-400">
          <span>{announcements.length} announcement(s)</span>
          <span>System ready</span>
        </footer>
      </div>
    </div>
  );
}
