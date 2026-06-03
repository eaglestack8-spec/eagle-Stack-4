export interface Ministry {
  id: string;
  title: string;
  description: string;
  icon: string; // Will map to Lucide icons
  category: string;
  color: string; // Gradient color theme for the card
  details: string[];
}

export interface TimelineYear {
  year: string;
  title: string;
  description: string;
}

export interface ChurchEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  category: 'Worship' | 'Study' | 'Prayer' | 'Special';
  image: string;
}

export interface Sermon {
  id: string;
  title: string;
  speaker: string;
  date: string;
  category: string;
  description: string;
  youtubeId: string;
  duration: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Worship' | 'Community' | 'Youth' | 'Events';
  url: string;
}
