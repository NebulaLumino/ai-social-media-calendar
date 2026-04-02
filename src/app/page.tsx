"use client";

import { useState } from "react";

export default function Home() {
  const [form, setForm] = useState({
    orgName: "",
    mission: "",
    upcomingEvents: "",
    impactStories: "",
    platforms: "",
    postingFrequency: "",
    campaignThemes: "",
    contentTypes: "",
  });
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.orgName || !form.mission) {
      setError("Please fill in organization name and mission.");
      return;
    }
    setLoading(true);
    setError("");
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const renderMarkdown = (text: string) => {
    return text.split("\n").map((line, i) => {
      const trimmed = line.trim();
      if (trimmed.startsWith("## ")) {
        return <h2 key={i} className="text-xl font-bold text-violet-200 mt-6 mb-2">{trimmed.replace("## ", "")}</h2>;
      }
      if (trimmed.startsWith("### ")) {
        return <h3 key={i} className="text-base font-semibold text-violet-300 mt-4 mb-1">{trimmed.replace("### ", "")}</h3>;
      }
      if (trimmed.startsWith("**") && trimmed.endsWith("**")) {
        return <p key={i} className="text-violet-100 font-semibold text-sm mt-3 mb-1">{trimmed.replace(/\*\*/g, "")}</p>;
      }
      if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
        return <li key={i} className="text-gray-300 text-sm leading-relaxed ml-4 mb-1">{trimmed.substring(2)}</li>;
      }
      if (trimmed === "") return <br key={i} />;
      return <p key={i} className="text-gray-300 text-sm leading-relaxed mb-1">{trimmed}</p>;
    });
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="text-3xl">📱</span>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-violet-400 to-violet-600 bg-clip-text text-transparent">
              AI Social Media Content Calendar & Impact Stories
            </h1>
          </div>
          <p className="text-gray-400 text-sm max-w-2xl mx-auto">
            Generate monthly content calendars, impact storytelling templates, hashtag strategies, and platform-specific social media plans for nonprofit organizations.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6 mb-8 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-violet-300 uppercase tracking-wider mb-1.5">Organization Name *</label>
              <input name="orgName" value={form.orgName} onChange={handleChange} placeholder="Ocean Conservancy Alliance"
                className="w-full bg-gray-800/70 border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-violet-300 uppercase tracking-wider mb-1.5">Posting Frequency</label>
              <input name="postingFrequency" value={form.postingFrequency} onChange={handleChange} placeholder="e.g., Daily, 5x/week, 3x/week"
                className="w-full bg-gray-800/70 border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-violet-300 uppercase tracking-wider mb-1.5">Mission Statement *</label>
            <textarea name="mission" value={form.mission} onChange={handleChange} rows={2}
              placeholder="Describe your organization's mission in 1-2 sentences..."
              className="w-full bg-gray-800/70 border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition resize-none" />
          </div>

          <div>
            <label className="block text-xs font-semibold text-violet-300 uppercase tracking-wider mb-1.5">Platforms</label>
            <input name="platforms" value={form.platforms} onChange={handleChange} placeholder="e.g., Facebook, Instagram, Twitter/X, LinkedIn, TikTok, YouTube"
              className="w-full bg-gray-800/70 border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition" />
          </div>

          <div>
            <label className="block text-xs font-semibold text-violet-300 uppercase tracking-wider mb-1.5">Upcoming Events</label>
            <textarea name="upcomingEvents" value={form.upcomingEvents} onChange={handleChange} rows={2}
              placeholder="e.g., Beach cleanup day (May 15), Annual fundraiser gala (June 20), Youth mentorship program launch (July 1)"
              className="w-full bg-gray-800/70 border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition resize-none" />
          </div>

          <div>
            <label className="block text-xs font-semibold text-violet-300 uppercase tracking-wider mb-1.5">Impact Stories Available</label>
            <textarea name="impactStories" value={form.impactStories} onChange={handleChange} rows={2}
              placeholder="List your available impact stories: e.g., Maria's job training success, the community garden transformation, 5 years of habitat restoration..."
              className="w-full bg-gray-800/70 border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition resize-none" />
          </div>

          <div>
            <label className="block text-xs font-semibold text-violet-300 uppercase tracking-wider mb-1.5">Campaign Themes</label>
            <input name="campaignThemes" value={form.campaignThemes} onChange={handleChange} placeholder="e.g., Summer of Service, Back-to-School Readiness, Year-End Giving, Earth Month"
              className="w-full bg-gray-800/70 border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition" />
          </div>

          <div>
            <label className="block text-xs font-semibold text-violet-300 uppercase tracking-wider mb-1.5">Content Types</label>
            <input name="contentTypes" value={form.contentTypes} onChange={handleChange} placeholder="e.g., Photos, short videos, infographics, stories/reels, donor spotlights"
              className="w-full bg-gray-800/70 border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition" />
          </div>

          {error && <p className="text-red-400 text-sm">{error}</p>}
          <button type="submit" disabled={loading}
            className="w-full bg-gradient-to-r from-violet-600 to-violet-700 hover:from-violet-500 hover:to-violet-600 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition-all duration-200 shadow-lg shadow-violet-900/30 text-sm">
            {loading ? "Generating Content Calendar..." : "Generate Social Media Content Calendar"}
          </button>
        </form>

        {result && (
          <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-violet-300">Generated Social Media Package</h2>
              <button onClick={() => navigator.clipboard.writeText(result)}
                className="text-xs text-gray-400 hover:text-violet-300 transition">📋 Copy</button>
            </div>
            <div className="space-y-0.5">{renderMarkdown(result)}</div>
          </div>
        )}
      </div>
    </main>
  );
}
