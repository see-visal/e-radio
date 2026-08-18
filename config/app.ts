export const appConfig = {
  name: "E-Radio",
  wordmark: "E-RADIO",
  tagline: "Listen to thousands of live stations anytime, anywhere.",
  splashDurationMs: 2400,
} as const;

export type NavId = "discover" | "schedule" | "library" | "saved";

export interface NavItem {
  id: NavId;
  labelKey: TranslationKey;
  href: string;
  icon: "discover" | "schedule" | "library" | "saved";
}

export const navItems: NavItem[] = [
  { id: "discover", labelKey: "discover", href: "/discover", icon: "discover" },
  { id: "schedule", labelKey: "schedule", href: "/schedule", icon: "schedule" },
  { id: "library", labelKey: "library", href: "/library", icon: "library" },
  { id: "saved", labelKey: "saved", href: "/saved", icon: "saved" },
];

export interface OnboardingSlide {
  id: string;
  title: string;
  body: string;
  visual: "icon" | "waves" | "genres" | "tap";
  cta?: string;
}

export const onboardingSlides: OnboardingSlide[] = [
  {
    id: "discover",
    title: "Discover Live Radio",
    body: "Listen to thousands of live stations anytime, anywhere.",
    visual: "icon",
  },
  {
    id: "anywhere",
    title: "Tune In From Anywhere",
    body: "Stream stations from 180+ countries in crisp, buffer-free audio.",
    visual: "waves",
  },
  {
    id: "favorites",
    title: "Pick Your Favorites",
    body: "Choose your favorite genres and stations to get a personalized experience.",
    visual: "genres",
    cta: "Continue",
  },
  {
    id: "play",
    title: "One Tap to Play",
    body: "Find, Save, and jump back into your favorite stations instantly.",
    visual: "tap",
    cta: "Let's Go!",
  },
];

export const storageKeys = {
  onboarded: "e-radio:onboarded",
  signedIn: "e-radio:signed-in",
  saved: "e-radio:saved",
  playlists: "e-radio:playlists",
  downloads: "e-radio:downloads",
  follows: "e-radio:follows",
  reminders: "e-radio:reminders",
  recents: "e-radio:recents",
  searchHistory: "e-radio:search-history",
  genres: "e-radio:genres",
  theme: "e-radio:theme",
  locale: "e-radio:locale",
  allowNotifications: "e-radio:allow-notifications",
  // Versioned so the seeded notification mock data reappears after older
  // development sessions stored dismissed records.
  dismissedNotifications: "e-radio:dismissed-notifications-v2",
  mutedSources: "e-radio:muted-sources-v2",
} as const;

/* ------------------------------------------------------------------ *
 * Localisation
 *
 * A deliberately small dictionary: navigation, screen titles and the
 * recurring actions. Content (episode titles, categories) stays as authored.
 * ------------------------------------------------------------------ */

export type Locale = "en" | "km";

export const locales: { id: Locale; label: string; native: string }[] = [
  { id: "en", label: "English", native: "English" },
  { id: "km", label: "Khmer", native: "ភាសាខ្មែរ" },
];

const en = {
  discover: "Discover",
  schedule: "Schedule",
  library: "Library",
  saved: "Saved",
  profile: "Profile",
  settings: "Settings",
  appearance: "Appearance",
  notifications: "Notifications",
  downloads: "Downloads",
  privacyPolicy: "Privacy Policy",
  darkMode: "Dark Mode",
  language: "Language",
  onAir: "On Air",
  forYou: "For You",
  trendingPrograms: "Trending programs",
  newReleases: "New releases",
  jumpBackIn: "Jump back in",
  recommendedPrograms: "Recommended programs",
  dailyChoice: "Daily Choice",
  allHits: "All Hits",
  specialByERadio: "Special by E-Radio",
  ambientMusic: "Ambient Music",
  song: "Song",
  seeAll: "See All",
  playLatest: "Play Latest",
  follow: "Follow",
  following: "Following",
  followers: "Follower",
  search: "Search",
  searchPlaceholder: "Radio, Podcast, Artist and more",
  today: "Today",
  upcoming: "Upcoming",
  latestUpdated: "Latest Updated",
  recommendedForYou: "Recommended for you",
  download: "Download",
  remindMe: "Reminder me",
  goToArtist: "Go to artist",
  createPlaylist: "Create a playlist",
  removeFromSaved: "Removed from Saved",
  hoursListened: "Hours listened",
  dayPoints: "Days Points",
  likes: "Likes",
  comments: "comments",
  addComment: "Add comments....",
  reply: "Reply",
  copyLink: "Copy link",
  signOut: "Sign out",
} as const;

export type TranslationKey = keyof typeof en;

const km: Record<TranslationKey, string> = {
  discover: "រកមើល",
  schedule: "កាលវិភាគ",
  library: "បណ្ណាល័យ",
  saved: "រក្សាទុក",
  profile: "គណនី",
  settings: "ការកំណត់",
  appearance: "រូបរាង",
  notifications: "ការជូនដំណឹង",
  downloads: "ការទាញយក",
  privacyPolicy: "គោលការណ៍ឯកជនភាព",
  darkMode: "ម៉ូដងងឹត",
  language: "ភាសា",
  onAir: "កំពុងផ្សាយ",
  forYou: "សម្រាប់អ្នក",
  trendingPrograms: "កម្មវិធីពេញនិយម",
  newReleases: "ចេញថ្មី",
  jumpBackIn: "បន្តស្តាប់",
  recommendedPrograms: "កម្មវិធីណែនាំ",
  dailyChoice: "ជម្រើសប្រចាំថ្ងៃ",
  allHits: "ពេញនិយមទាំងអស់",
  specialByERadio: "ពិសេសដោយ E-Radio",
  ambientMusic: "តន្ត្រីបរិយាកាស",
  song: "បទចម្រៀង",
  seeAll: "មើលទាំងអស់",
  playLatest: "លេងចុងក្រោយ",
  follow: "តាមដាន",
  following: "កំពុងតាមដាន",
  followers: "អ្នកតាមដាន",
  search: "ស្វែងរក",
  searchPlaceholder: "វិទ្យុ, Podcast, សិល្បករ និងច្រើនទៀត",
  today: "ថ្ងៃនេះ",
  upcoming: "នឹងមកដល់",
  latestUpdated: "ធ្វើបច្ចុប្បន្នភាពថ្មី",
  recommendedForYou: "ណែនាំសម្រាប់អ្នក",
  download: "ទាញយក",
  remindMe: "រំលឹកខ្ញុំ",
  goToArtist: "ទៅកាន់សិល្បករ",
  createPlaylist: "បង្កើតបញ្ជីចម្រៀង",
  removeFromSaved: "ដកចេញពីការរក្សាទុក",
  hoursListened: "ម៉ោងបានស្តាប់",
  dayPoints: "ពិន្ទុប្រចាំថ្ងៃ",
  likes: "ចូលចិត្ត",
  comments: "មតិយោបល់",
  addComment: "បញ្ចូលមតិយោបល់....",
  reply: "ឆ្លើយតប",
  copyLink: "ចម្លងតំណ",
  signOut: "ចាកចេញ",
};

export const dictionaries: Record<Locale, Record<TranslationKey, string>> = {
  en,
  km,
};

/* ------------------------------------------------------------------ *
 * Onboarding topics — the chips on the "Pick Your Favorites" slide
 * ------------------------------------------------------------------ */

export interface Topic {
  id: string;
  label: string;
  icon:
    | "newspaper"
    | "graduation"
    | "dumbbell"
    | "music"
    | "coin"
    | "smile"
    | "coffee"
    | "radio"
    | "atom"
    | "compass"
    | "leaf"
    | "waves"
    | "flame"
    | "briefcase";
  tint: string;
}

export const onboardingTopics: Topic[] = [
  { id: "news", label: "News& Talk", icon: "newspaper", tint: "#ef4444" },
  { id: "education", label: "Education", icon: "graduation", tint: "#3b82f6" },
  { id: "sports", label: "Sports", icon: "dumbbell", tint: "#f97316" },
  { id: "music", label: "Music", icon: "music", tint: "#8b5cf6" },
  { id: "economy", label: "Economy", icon: "coin", tint: "#f5b544" },
  { id: "infotainment", label: "Infotainment", icon: "smile", tint: "#f5b544" },
  { id: "lifestyle", label: "Lifestyle", icon: "coffee", tint: "#14b8a6" },
  { id: "radio", label: "Radio", icon: "radio", tint: "#8b5cf6" },
  { id: "ams", label: "AMS Programs", icon: "atom", tint: "#3b82f6" },
  { id: "culture", label: "Culture", icon: "compass", tint: "#ef4444" },
  { id: "relaxation", label: "Relaxation", icon: "leaf", tint: "#22c55e" },
  { id: "ambient", label: "Ambient", icon: "waves", tint: "#22c55e" },
  { id: "trends", label: "Trends", icon: "flame", tint: "#f97316" },
  { id: "business", label: "Business", icon: "briefcase", tint: "#8b5cf6" },
];
