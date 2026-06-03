import { Ministry, TimelineYear, ChurchEvent, Sermon, GalleryItem } from './types';

export const CHURCH_NAME = "Aurora Grace Church";
export const CHURCH_TAGLINE = "A Place of Faith, Hope, and Love";
export const PASTOR_MESSAGE = {
  name: "Dr. Michael Vance",
  title: "Lead Pastor",
  avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400&h=400",
  quote: "Welcome to Aurora Grace. We believe that faith is a journey, hope is anchor, and love is our highest calling. In a world of shadows, we seek to be a beacon of God's glowing light, bringing together hearts from all walks of life under the beauty of grace.",
  message: "We are more than just a congregation; we are a vibrant, active community of believers seeking to be transformed by love. Whether you are seeking answers, looking for a spiritual home, or searching for a community where you can grow and serve, there is a place for you here. Come as you are, and experience the warmth of fellowship, the power of worship, and the healing presence of the Holy Spirit."
};

export const MISSION_VISION = {
  mission: "To welcome all people into a deep, transforming relationship with Jesus Christ, sharing His radiant hope, unconditional love, and spiritual healing with our community and the world.",
  vision: "To be a luminous spiritual sanctuary, guiding generations through modern faith expression, collaborative outreach, and a living, glowing testament of God's grace."
};

export const TIMELINE: TimelineYear[] = [
  {
    year: "1996",
    title: "The Humble Spark",
    description: "Founded as a small home circle with twelve passionate families seeking modern, relational fellowship."
  },
  {
    year: "2005",
    title: "Building the Sanctuary",
    description: "Constructed our beautiful sanctuary, designed with expansive structural glass and open architecture to symbolize transparent faith."
  },
  {
    year: "2015",
    title: "Expanding Global Outreach",
    description: "Launched our regional outreach ministries and online live-streamed services, extending comforting fellowship globally."
  },
  {
    year: "2026",
    title: "The Vision for Tomorrow",
    description: "Inaugurating our hybrid-interactive community youth and digital resources hub, lighting a bright path for future generations."
  }
];

export const MINISTRIES: Ministry[] = [
  {
    id: "youth",
    title: "Youth Ministry",
    description: "Empowering the next generation to step boldly into their purpose. Weekly interactive rallies, deep connection groups, and annual leadership camps.",
    icon: "Sparkles",
    category: "NextGen",
    color: "from-blue-600/20 via-purple-600/10 to-transparent",
    details: ["Youth Rallies: Fridays 7:00 PM", "Small Groups: Sunday mornings", "Annual Summer Camp Retreats", "High School Leadership Development"]
  },
  {
    id: "children",
    title: "Children's Ministry",
    description: "Creating safe, joyful, and creative spaces where children encounter God's love through interactive storytelling, music, and fun games.",
    icon: "Baby",
    category: "NextGen",
    color: "from-cyan-600/20 via-blue-600/10 to-transparent",
    details: ["Kids Worship: Sundays 10:00 AM", "Praise & Craft Workshops", "Vacation Bible School", "Nursery Care & Parent Support"]
  },
  {
    id: "women",
    title: "Women's Fellowship",
    description: "A sisterhood of faith, encouragement, and action. Quarterly brunches, weekly Bible studies, and dedicated community prayer networks.",
    icon: "Heart",
    category: "Fellowship",
    color: "from-rose-600/20 via-purple-600/10 to-transparent",
    details: ["Weekly Study: Tuesdays 10:00 AM", "Quarterly Fellowship Brunches", "Intercessory Prayer Network", "Annual Women's Retreat"]
  },
  {
    id: "men",
    title: "Men's Fellowship",
    description: "Building strong, reliable mentor leaders through deep brotherhood, practical service projects, weekend campfires, and intentional accountability.",
    icon: "Shield",
    category: "Fellowship",
    color: "from-violet-600/20 via-indigo-600/10 to-transparent",
    details: ["Breakfast Huddles: 1st Saturdays", "Community Support Teams", "Discipleship Study: Thursdays", "Annual Outdoor Survival Trip"]
  },
  {
    id: "music",
    title: "Music & Worship Arts",
    description: "Leading the congregation into authentic, soul-stirring worship. Merging classic acoustics, modern synth, and stunning visual production.",
    icon: "Music",
    category: "Creative",
    color: "from-fuchsia-600/20 via-pink-600/10 to-transparent",
    details: ["Worship Team Rehearsal: Thursdays", "Tech Production Training", "Seasonal Creative Presentations", "Songwriting and Musician Workshops"]
  },
  {
    id: "outreach",
    title: "Community Outreach",
    description: "Being the hands and feet of love in our city. Organizing food drives, clothing drives, local school partnerships, and shelter support.",
    icon: "Globe",
    category: "Outreach",
    color: "from-emerald-600/20 via-cyan-600/10 to-transparent",
    details: ["Weekly Community Pantry", "Shelter & Recovery Teams", "School Supplies Outreach", "Interfaith Community Partnerships"]
  }
];

export const EVENTS: ChurchEvent[] = [
  {
    id: "worship-1",
    title: "Sunday Majesty Worship",
    date: "Every Sunday",
    time: "10:00 AM & 12:00 PM",
    location: "Main Sanctuary & Live Online",
    description: "Join us for our signature blended worship service, featuring inspirational choir, modern synth sounds, and a practical message of hope.",
    category: "Worship",
    image: "https://images.unsplash.com/photo-1544427928-142f9eca5165?auto=format&fit=crop&q=80&w=600&h=400"
  },
  {
    id: "study-1",
    title: "Midweek Grace Bible Study",
    date: "Every Wednesday",
    time: "7:00 PM - 8:30 PM",
    location: "Grace Hall & Zoom",
    description: "Diving deep into sacred scriptures with friendly open discussions, looking for direct theological guidance in our modern daily lives.",
    category: "Study",
    image: "https://images.unsplash.com/photo-1504052434569-70ad5836ab90?auto=format&fit=crop&q=80&w=600&h=400"
  },
  {
    id: "prayer-1",
    title: "Sunrise Prayer Circle",
    date: "Saturdays",
    time: "7:00 AM - 8:00 AM",
    location: "Prayer Chapel & Gardens",
    description: "An hour of quiet contemplation, individual reflection, and collective prayer for our community, starting the day in absolute serenity.",
    category: "Prayer",
    image: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&q=80&w=600&h=400"
  },
  {
    id: "special-1",
    title: "Aurora Youth Summer Rally",
    date: "June 26, 2026",
    time: "6:00 PM - 10:00 PM",
    location: "Church Plaza",
    description: "A spectacular outdoor summer rally featuring live acoustic bands, outdoor street-food trucks, active team challenges, and a blazing bonfire.",
    category: "Special",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=600&h=400"
  },
  {
    id: "special-2",
    title: "Community Hope Harvest Feast",
    date: "November 21, 2026",
    time: "1:00 PM - 5:00 PM",
    location: "Community Center",
    description: "Our landmark annual Thanksgiving banquet. Over 500 hot meals cooked and served collaboratively with our amazing city volunteers.",
    category: "Special",
    image: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&q=80&w=600&h=400"
  }
];

export const SERMONS: Sermon[] = [
  {
    id: "sermon-1",
    title: "Walking in Divine Light",
    speaker: "Dr. Michael Vance",
    date: "May 31, 2026",
    category: "Spiritual Growth",
    description: "Discover how to navigate life's darkest seasons by tuning your heart to God's luminous promise. In this sermon, we explore Psalm 119 and focus on establishing practical steps towards self-compassion and divine guidance.",
    youtubeId: "dQw4w9WgXcQ", // Representative template, can play or render wonderfully
    duration: "42:15"
  },
  {
    id: "sermon-2",
    title: "The Power of Radical Hope",
    speaker: "Rev. Sarah Jenkins",
    date: "May 24, 2026",
    category: "Restoration",
    description: "A motivating sermon on how hope is not passive; it is a muscular, active trust. Analyzing the story of Abraham and Sarah, we learn to look beyond temporary difficulties to find deep anchor points for our souls.",
    youtubeId: "bY2_36PZc50",
    duration: "38:40"
  },
  {
    id: "sermon-3",
    title: "Sustained by Eternal Grace",
    speaker: "Dr. Michael Vance",
    date: "May 17, 2026",
    category: "Grace",
    description: "Exploring the depth of unconditional love. This message unpacks Romans 8, tracing how grace lifts us out of burden and shame, empowering us to stand as complete joint-heirs of an eternal legacy of peace.",
    youtubeId: "f9wXW1Oa3hE",
    duration: "45:10"
  },
  {
    id: "sermon-4",
    title: "A Heart of Radical Service",
    speaker: "Rev. Sarah Jenkins",
    date: "May 10, 2026",
    category: "Community",
    description: "Laying down our self-interest to experience true relational abundance. We study Christ's foot-washing narrative and explore how local service serves as a literal bridge for cosmic reconciliation.",
    youtubeId: "V_POnbA1Z1E",
    duration: "35:20"
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g-1",
    title: "Luminous Easter Praise",
    category: "Worship",
    url: "https://images.unsplash.com/photo-1544427928-142f9eca5165?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "g-2",
    title: "Global Faith Forum",
    category: "Events",
    url: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "g-3",
    title: "Plaza Bonfire & Fellowship",
    category: "Youth",
    url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "g-4",
    title: "Children's Creative Storytelling",
    category: "Youth",
    url: "https://images.unsplash.com/photo-1481824429379-07aa5e5b0739?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "g-5",
    title: "Food Truck Community Drive",
    category: "Community",
    url: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "g-6",
    title: "Sanctuary Dawn Contemplation",
    category: "Worship",
    url: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&q=80&w=800"
  }
];
