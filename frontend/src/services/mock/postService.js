// Post & Calendar Service with reminder simulation and rescheduling
import { sleep } from '@/lib/utils';
import { INITIAL_SCHEDULED_POSTS, MOCK_POSTS } from '@/data/mockData';

let scheduledPostsList = [...INITIAL_SCHEDULED_POSTS];

export async function getScheduledPosts() {
  await sleep(400);
  return [...scheduledPostsList];
}

export async function getRecentPublishedPosts() {
  await sleep(350);
  return [...MOCK_POSTS];
}

export async function schedulePost(postData) {
  await sleep(550);
  const newPost = {
    id: `sched-${Date.now().toString().slice(-4)}`,
    title: postData.title || "Festive Instagram Post",
    caption: postData.caption || "",
    posterId: postData.posterId || "post-1",
    imageUrl: postData.imageUrl || "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&auto=format&fit=crop&q=80",
    scheduledFor: postData.scheduledFor || new Date().toISOString(),
    mode: postData.mode || "Auto-publish to Instagram",
    reminderTime: postData.reminderTime || "at time",
    reminderChannels: postData.reminderChannels || ["in-app"],
    status: postData.status || "Scheduled",
    channel: "Instagram",
    bestTimeRecommended: Boolean(postData.bestTimeRecommended)
  };

  scheduledPostsList.push(newPost);
  return newPost;
}

export async function updatePostDate(postId, newDateStr) {
  await sleep(300);
  scheduledPostsList = scheduledPostsList.map(p => {
    if (p.id === postId) {
      return { ...p, scheduledFor: newDateStr };
    }
    return p;
  });
  return scheduledPostsList.find(p => p.id === postId);
}

export async function deleteScheduledPost(postId) {
  await sleep(300);
  scheduledPostsList = scheduledPostsList.filter(p => p.id !== postId);
  return true;
}
