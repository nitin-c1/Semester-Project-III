// Instagram Analytics mock service with 90-day trend data and filters
import { sleep } from '@/lib/utils';
import { generate90DaysInstagramMetrics, MOCK_POSTS, BEST_POSTING_HEATMAP } from '@/data/mockData';
import Papa from 'papaparse';

const cached90Days = generate90DaysInstagramMetrics();

export async function getInstagramAnalytics(days = 30, comparePrevious = false) {
  await sleep(450);

  const currentSlice = cached90Days.slice(-days);
  const previousSlice = comparePrevious ? cached90Days.slice(-days * 2, -days) : null;

  // Calculate summary metrics
  const totalReach = currentSlice.reduce((sum, item) => sum + item.reach, 0);
  const avgEngagement = (
    currentSlice.reduce((sum, item) => sum + item.engagementRate, 0) / currentSlice.length
  ).toFixed(2);
  const startFollowers = currentSlice[0]?.followers || 14000;
  const endFollowers = currentSlice[currentSlice.length - 1]?.followers || 18420;
  const netFollowersGain = endFollowers - startFollowers;

  // Post type metrics
  const postTypeBreakdown = [
    { type: "Reel", count: 12, avgReach: 38200, avgEngagement: 12.4, color: "#6366F1" },
    { type: "Carousel", count: 8, avgReach: 23400, avgEngagement: 11.8, color: "#14B8A6" },
    { type: "Image", count: 5, avgReach: 12600, avgEngagement: 9.8, color: "#FB923C" }
  ];

  return {
    timeframeDays: days,
    metricsSummary: {
      followers: endFollowers,
      followerGain: netFollowersGain,
      followerGrowthPercent: "+14.8%",
      totalReach: totalReach,
      reachGrowthPercent: "+28.4%",
      avgEngagementRate: `${avgEngagement}%`,
      engagementChange: "+1.9%",
      postsCount: 25,
      messagesSentThisMonth: 3450,
    },
    timeseries: currentSlice,
    previousTimeseries: previousSlice,
    postTypeBreakdown,
    heatmap: BEST_POSTING_HEATMAP,
    topPosts: MOCK_POSTS.slice(0, 10),
    allPosts: MOCK_POSTS,
    aiWeeklyInsight: {
      summary: "Priya, your Instagram Reels featuring behind-the-scenes mawa & sourdough baking gained 2.8x more saves than static photos this month! Koregaon Park and Kothrud foodies engage heaviest between 6:30 PM and 8:30 PM on Fridays and Saturdays.",
      actionItem: "Schedule your Diwali teaser video for this Saturday at 7:00 PM to maximize reach among Pune dessert lovers."
    }
  };
}

export async function syncInstagramAccount() {
  await sleep(800);
  return {
    syncedAt: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
    tokenHealth: "Healthy (Refreshed)",
    newPostsImported: 2,
  };
}

export function exportAnalyticsCsv(data) {
  const csv = Papa.unparse(data.timeseries.map(d => ({
    "Date": d.date,
    "Followers Total": d.followers,
    "Reach": d.reach,
    "Impressions": d.impressions,
    "Engagement Rate (%)": d.engagementRate,
    "Likes": d.likes,
    "Saves": d.saves,
    "Comments": d.comments
  })));

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `marketmate_instagram_analytics_${data.timeframeDays}d.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
