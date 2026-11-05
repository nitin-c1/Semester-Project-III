import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAppStore } from '@/store/useAppStore';
import { toast } from '@/store/useToastStore';
import { getScheduledPosts, schedulePost, updatePostDate, deleteScheduledPost } from '@/services/mock/postService';
import { POSTER_TEMPLATES } from '@/data/mockData';
import { StatusBadge } from '@/components/common/Badge';
import Button from '@/components/common/Button';
import {
  Calendar as CalendarIcon,
  Clock,
  Sparkles,
  BellRing,
  PlusCircle,
  Copy,
  ChevronLeft,
  ChevronRight,
  Send,
  Eye,
  Trash2,
  X,
  Check,
  Instagram
} from 'lucide-react';

export default function CalendarPage() {
  const [searchParams] = useSearchParams();
  const { setActiveReminderModal } = useAppStore();

  const [posts, setPosts] = useState([]);
  const [viewMode, setViewMode] = useState('month'); // "month", "week", "list"
  const [currentDate, setCurrentDate] = useState(new Date('2026-10-01'));
  const [isLoading, setIsLoading] = useState(true);

  // Schedule Drawer State
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedPoster, setSelectedPoster] = useState(POSTER_TEMPLATES[0]);
  const [caption, setCaption] = useState(
    "Only 4 days left for 15% Early Bird discount on our Royal Mawa Diwali Hampers! 🪔 Pune dessert lovers, pre-order now via link in bio."
  );
  const [postTitle, setPostTitle] = useState("Diwali Early Bird Reminder");
  const [scheduledDateTime, setScheduledDateTime] = useState("2026-10-03T19:00");
  const [publishMode, setPublishMode] = useState("Auto-publish to Instagram"); // or "Remind me to post"
  const [reminderTime, setReminderTime] = useState("30 min before");
  const [reminderChannels, setReminderChannels] = useState(["in-app", "browser notification"]);

  useEffect(() => {
    async function load() {
      setIsLoading(true);
      const data = await getScheduledPosts();
      setPosts(data);

      if (searchParams.get('schedule') === '1') {
        setIsDrawerOpen(true);
        const captionParam = searchParams.get('caption');
        const imgParam = searchParams.get('img');
        if (captionParam) setCaption(decodeURIComponent(captionParam));
        if (imgParam) {
          const match = POSTER_TEMPLATES.find(p => p.imageUrl === decodeURIComponent(imgParam));
          if (match) setSelectedPoster(match);
        }
      }
      setIsLoading(false);
    }
    load();
  }, [searchParams]);

  // Demo Trigger Reminder Button
  const handleTriggerDemo = (post) => {
    toast.info("Instagram Reminder Fired! ⏰", "Ready to publish to @sweetcrumbs_pune.");
    setActiveReminderModal(post);
  };

  // Schedule submit
  const handleSaveSchedule = async (e) => {
    e.preventDefault();
    const newPost = await schedulePost({
      title: postTitle,
      caption,
      posterId: selectedPoster.id,
      imageUrl: selectedPoster.imageUrl,
      scheduledFor: scheduledDateTime,
      mode: publishMode,
      reminderTime,
      reminderChannels,
      status: "Scheduled",
      bestTimeRecommended: scheduledDateTime.includes("19:00")
    });

    setPosts(prev => [...prev, newPost]);
    setIsDrawerOpen(false);
    toast.success("Post Scheduled!", `Set for ${new Date(scheduledDateTime).toLocaleDateString('en-IN')}`);
  };

  const handleDragOver = (e) => e.preventDefault();

  const handleDropOnDate = async (e, targetDateStr) => {
    e.preventDefault();
    const postId = e.dataTransfer.getData('text/plain');
    if (!postId) return;

    const updated = await updatePostDate(postId, `${targetDateStr}T19:00:00`);
    setPosts(prev => prev.map(p => p.id === postId ? updated : p));
    toast.success("Rescheduled", `Post moved to ${targetDateStr}`);
  };

  // Render Calendar Month Grid Days (October 2026)
  const daysInMonth = 31;
  const monthDays = Array.from({ length: daysInMonth }, (_, i) => {
    const dayNum = i + 1;
    const dateStr = `2026-10-${dayNum.toString().padStart(2, '0')}`;
    const dayPosts = posts.filter(p => p.scheduledFor.startsWith(dateStr));
    return { dayNum, dateStr, dayPosts };
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Content Calendar & Reminders
          </h2>
          <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400">
            Plan, drag-to-reschedule, and preview automated Instagram notifications
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {/* View Mode Toggle */}
          <div className="flex items-center p-1 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-soft">
            {['month', 'week', 'list'].map((m) => (
              <button
                key={m}
                onClick={() => setViewMode(m)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize transition ${
                  viewMode === m
                    ? "bg-brand-600 text-white shadow-sm"
                    : "text-slate-500 hover:text-slate-800 dark:hover:text-white"
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          <Button
            variant="primary"
            size="sm"
            onClick={() => setIsDrawerOpen(true)}
            leftIcon={PlusCircle}
          >
            Schedule Post
          </Button>
        </div>
      </div>

      {/* Month Navigation & Demo Bar */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-4 border border-slate-100 dark:border-slate-800 shadow-soft flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <button className="p-1.5 rounded-xl hover:bg-warm-100 dark:hover:bg-slate-800 text-slate-500">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="p-1.5 rounded-xl hover:bg-warm-100 dark:hover:bg-slate-800 text-slate-500">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <span className="font-extrabold text-base text-slate-900 dark:text-white">
            October 2026 (Diwali Festive Month)
          </span>
        </div>

        {/* Trigger Reminder Demo Button */}
        <div className="flex items-center gap-2">
          <Button
            variant="peach"
            size="xs"
            onClick={() => handleTriggerDemo(posts[0] || {
              id: "demo",
              title: "Diwali Hamper Early Bird",
              caption: "Only 4 days left for 15% Early Bird discount on our Royal Mawa Diwali Hampers! 🪔 Pune lovers, order via link in bio.",
              imageUrl: POSTER_TEMPLATES[0].imageUrl
            })}
            leftIcon={BellRing}
          >
            Trigger Reminder Now (Demo)
          </Button>
        </div>
      </div>

      {/* View: Month Grid */}
      {viewMode === 'month' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-soft overflow-hidden">
          {/* Weekday headers */}
          <div className="grid grid-cols-7 bg-warm-100/70 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 text-center py-2.5 text-[11px] font-bold uppercase text-slate-500 tracking-wider">
            <span>Sun</span>
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span className="text-brand-600 font-extrabold">Sat (Peak)</span>
          </div>

          {/* Days */}
          <div className="grid grid-cols-7 divide-x divide-y divide-slate-100 dark:divide-slate-800 min-h-[640px]">
            {monthDays.map((day) => {
              const isSaturday = (day.dayNum + 3) % 7 === 6; // roughly Saturday for Oct 2026

              return (
                <div
                  key={day.dayNum}
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDropOnDate(e, day.dateStr)}
                  className={`p-2 min-h-[110px] flex flex-col justify-between transition-colors ${
                    isSaturday ? "bg-brand-50/20 dark:bg-brand-950/10" : ""
                  }`}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className={`font-bold ${day.dayPosts.length > 0 ? "text-brand-600" : "text-slate-400"}`}>
                      {day.dayNum}
                    </span>
                    {isSaturday && (
                      <span className="text-[9px] text-amber-500 font-bold" title="Peak Pune slot">7PM 🔥</span>
                    )}
                  </div>

                  <div className="space-y-1.5 my-auto">
                    {day.dayPosts.map((post) => (
                      <div
                        key={post.id}
                        draggable
                        onDragStart={(e) => e.dataTransfer.setData('text/plain', post.id)}
                        onClick={() => handleTriggerDemo(post)}
                        className="p-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow hover:border-brand-400 cursor-grab active:cursor-grabbing transition text-left group"
                      >
                        <div className="flex items-center gap-1.5">
                          <img
                            src={post.imageUrl}
                            alt=""
                            className="w-6 h-6 rounded-md object-cover shrink-0"
                          />
                          <span className="text-[10px] font-bold text-slate-800 dark:text-slate-100 truncate flex-1">
                            {post.title}
                          </span>
                        </div>
                        <div className="flex items-center justify-between mt-1 text-[9px] text-slate-400">
                          <span>{post.mode === 'Auto-publish to Instagram' ? 'Auto' : 'Remind'}</span>
                          <span className="text-brand-600 font-semibold">
                            {new Date(post.scheduledFor).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="text-right">
                    {day.dayPosts.length === 0 && (
                      <button
                        onClick={() => {
                          setScheduledDateTime(`${day.dateStr}T19:00`);
                          setIsDrawerOpen(true);
                        }}
                        className="text-[10px] text-slate-300 hover:text-brand-600 transition"
                      >
                        + Add
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* View: List View */}
      {(viewMode === 'list' || viewMode === 'week') && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-soft overflow-hidden">
          <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">
              Scheduled Posts Queue ({posts.length})
            </h3>
            <span className="text-xs text-slate-400">Auto-publish or manual reminders</span>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {posts.map((post) => (
              <div
                key={post.id}
                className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-warm-50 dark:hover:bg-slate-800/40 transition"
              >
                <div className="flex items-start gap-3">
                  <img
                    src={post.imageUrl}
                    alt={post.title}
                    className="w-16 h-16 rounded-2xl object-cover shrink-0 shadow-sm"
                  />
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <StatusBadge status={post.status} />
                      <span className="text-xs text-slate-400">
                        {post.mode}
                      </span>
                      {post.bestTimeRecommended && (
                        <span className="text-[10px] text-amber-600 font-bold flex items-center gap-0.5">
                          <Sparkles className="w-3 h-3" /> Pune Prime Slot
                        </span>
                      )}
                    </div>
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                      {post.title}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 max-w-xl">
                      {post.caption}
                    </p>
                    <div className="text-[11px] text-slate-400 flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{new Date(post.scheduledFor).toLocaleString('en-IN', {
                        weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
                      })}</span>
                      <span>•</span>
                      <span>Remind: {post.reminderTime} via {post.reminderChannels?.join(', ')}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Button
                    variant="peach"
                    size="xs"
                    onClick={() => handleTriggerDemo(post)}
                    leftIcon={BellRing}
                  >
                    Trigger Reminder
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Schedule Post Drawer */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-xl bg-white dark:bg-slate-900 h-full p-6 md:p-8 shadow-2xl flex flex-col justify-between overflow-y-auto animate-in slide-in-from-right duration-200">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
                <div>
                  <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">
                    Schedule Instagram Post
                  </h3>
                  <p className="text-xs text-slate-400">Sweet Crumbs Bakery • Koregaon Park & FC Road</p>
                </div>
                <button onClick={() => setIsDrawerOpen(false)} className="text-slate-400 hover:text-slate-600">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Title */}
              <div>
                <label className="text-xs font-semibold uppercase text-slate-500">Post Title / Memo</label>
                <input
                  type="text"
                  value={postTitle}
                  onChange={(e) => setPostTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                />
              </div>

              {/* Choose Poster from Library */}
              <div>
                <label className="text-xs font-semibold uppercase text-slate-500 mb-2 block">
                  Select Creative from Library
                </label>
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {POSTER_TEMPLATES.slice(0, 6).map((tmpl) => (
                    <button
                      key={tmpl.id}
                      type="button"
                      onClick={() => setSelectedPoster(tmpl)}
                      className={`relative w-20 h-20 rounded-xl overflow-hidden shrink-0 border-2 transition ${
                        selectedPoster.id === tmpl.id
                          ? "border-brand-600 shadow-glow"
                          : "border-slate-200 dark:border-slate-700 opacity-70"
                      }`}
                    >
                      <img src={tmpl.imageUrl} alt="" className="w-full h-full object-cover" />
                      {selectedPoster.id === tmpl.id && (
                        <div className="absolute top-1 right-1 w-4 h-4 rounded-full bg-brand-600 text-white flex items-center justify-center text-[10px]">
                          ✓
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Caption with AI Button */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-semibold uppercase text-slate-500">Caption & Hashtags</label>
                  <button
                    type="button"
                    onClick={() => {
                      setCaption("Priya's Diwali Mawa Cake Special! Handcrafted with pure Indapur ghee & saffron. Pre-orders open now: link in bio 🪔✨ #PuneBakery #SweetCrumbs");
                      toast.info("AI Caption Inserted", "Added high-converting Hinglish teaser.");
                    }}
                    className="text-xs text-brand-600 hover:underline font-semibold flex items-center gap-1"
                  >
                    <Sparkles className="w-3.5 h-3.5" /> AI Suggest Caption
                  </button>
                </div>
                <textarea
                  rows={4}
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-warm-50 dark:bg-slate-800 text-xs"
                />
              </div>

              {/* Date and Time with "Best Time" suggestion */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-semibold uppercase text-slate-500">Date & Time</span>
                  <button
                    type="button"
                    onClick={() => {
                      setScheduledDateTime("2026-10-03T19:00");
                      toast.success("Applied Saturday 7:00 PM slot");
                    }}
                    className="text-[11px] text-amber-600 font-bold bg-amber-50 px-2.5 py-0.5 rounded-full flex items-center gap-1"
                  >
                    <Sparkles className="w-3 h-3" /> Best time: Saturday 7 PM
                  </button>
                </div>
                <input
                  type="datetime-local"
                  value={scheduledDateTime}
                  onChange={(e) => setScheduledDateTime(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                />
              </div>

              {/* Mode Toggle: Auto-publish or Remind me to post */}
              <div>
                <label className="text-xs font-semibold uppercase text-slate-500 mb-2 block">Publishing Mode</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setPublishMode("Auto-publish to Instagram")}
                    className={`p-3 rounded-2xl border text-left transition ${
                      publishMode === 'Auto-publish to Instagram'
                        ? "bg-brand-50 border-brand-500 text-brand-700 font-bold"
                        : "border-slate-200 text-slate-600"
                    }`}
                  >
                    <Instagram className="w-4 h-4 mb-1 text-brand-600" />
                    <div className="text-xs">Auto-Publish</div>
                    <div className="text-[10px] text-slate-400 font-normal">Directly to feed via Meta API</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPublishMode("Remind me to post")}
                    className={`p-3 rounded-2xl border text-left transition ${
                      publishMode === 'Remind me to post'
                        ? "bg-peach-50 border-peach-500 text-peach-700 font-bold"
                        : "border-slate-200 text-slate-600"
                    }`}
                  >
                    <BellRing className="w-4 h-4 mb-1 text-peach-500" />
                    <div className="text-xs">Remind Me to Post</div>
                    <div className="text-[10px] text-slate-400 font-normal">Push notification + 1-tap copy</div>
                  </button>
                </div>
              </div>

              {/* Reminder Settings */}
              <div className="p-4 rounded-2xl bg-warm-50 dark:bg-slate-800 space-y-3 text-xs">
                <div>
                  <label className="font-semibold uppercase text-slate-500 text-[10px]">When to Remind</label>
                  <div className="flex gap-1.5 mt-1">
                    {["at time", "30 min before", "1 hour before", "1 day before"].map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setReminderTime(t)}
                        className={`flex-1 py-1 rounded-lg border text-[11px] font-medium transition ${
                          reminderTime === t
                            ? "bg-brand-600 text-white border-brand-600"
                            : "border-slate-200 text-slate-600"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="font-semibold uppercase text-slate-500 text-[10px]">Delivery Channels</label>
                  <div className="flex gap-2 mt-1">
                    {["in-app", "email", "browser notification"].map((ch) => {
                      const isSelected = reminderChannels.includes(ch);
                      return (
                        <button
                          key={ch}
                          type="button"
                          onClick={() => {
                            if (isSelected) {
                              setReminderChannels(prev => prev.filter(c => c !== ch));
                            } else {
                              setReminderChannels(prev => [...prev, ch]);
                            }
                          }}
                          className={`px-2.5 py-1 rounded-lg border text-[11px] font-medium transition ${
                            isSelected
                              ? "bg-slate-800 text-white dark:bg-white dark:text-slate-900 border-transparent"
                              : "border-slate-200 text-slate-500"
                          }`}
                        >
                          {isSelected ? "✓ " : ""}{ch}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-2">
              <Button variant="outline" size="sm" onClick={() => setIsDrawerOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" size="sm" onClick={handleSaveSchedule} leftIcon={CalendarIcon}>
                Confirm Schedule
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
