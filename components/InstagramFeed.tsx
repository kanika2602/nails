
import React from 'react';
import { Instagram, Heart, MessageCircle } from 'lucide-react';

interface InstagramPost {
  id: string;
  imageUrl: string;
  likes: string;
  comments: string;
  caption: string;
}

const MOCK_POSTS: InstagramPost[] = [
  { id: '1', imageUrl: 'https://images.unsplash.com/photo-1632345033839-23ef6e254898?auto=format&fit=crop&q=80&w=600&h=600', likes: '1.2k', comments: '45', caption: 'Dreamy blush vibes today ✨ #ThePixiDust #PressOnNails' },
  { id: '2', imageUrl: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80&w=600&h=600', likes: '890', comments: '22', caption: 'Midnight velvet for the win! 🌙 Stunning gold foil details.' },
  { id: '3', imageUrl: 'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?auto=format&fit=crop&q=80&w=600&h=600', likes: '2.5k', comments: '112', caption: 'Classic french with a modern twist. Handmade with love. #CustomNails' },
  { id: '4', imageUrl: 'https://images.unsplash.com/photo-1522337360744-da4827010461?auto=format&fit=crop&q=80&w=600&h=600', likes: '1.5k', comments: '67', caption: 'Client selfie! Looking stunning in her Ethereal set. ✨' },
  { id: '5', imageUrl: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&q=80&w=600&h=600', likes: '3.1k', comments: '89', caption: 'Rose gold dreams come true. Tag us to be featured!' },
  { id: '6', imageUrl: 'https://images.unsplash.com/photo-1604902396830-aca29e19b067?auto=format&fit=crop&q=80&w=600&h=600', likes: '940', comments: '31', caption: 'Perfect for the weekend getaway. Durable and stylish.' },
  { id: '7', imageUrl: 'https://images.unsplash.com/photo-1610992015732-2449b0c26670?auto=format&fit=crop&q=80&w=600&h=600', likes: '1.8k', comments: '54', caption: 'Chrome finish catching all the light. ✨ #PixiMagic' },
  { id: '8', imageUrl: 'https://images.unsplash.com/photo-1504198266287-1659872e6590?auto=format&fit=crop&q=80&w=600&h=600', likes: '2.2k', comments: '78', caption: 'Cozy knits and custom tips. Fall collection dropping soon.' },
];

const InstagramFeed: React.FC<{ limit?: number; showHeader?: boolean }> = ({ limit, showHeader = true }) => {
  const posts = limit ? MOCK_POSTS.slice(0, limit) : MOCK_POSTS;

  return (
    <div className="space-y-12 animate-fade-in">
      {showHeader && (
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-2 text-rose-gold">
            <Instagram className="w-6 h-6" />
            <span className="text-xs font-bold tracking-[0.4em] uppercase">Pixies on the Gram</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif text-slate-900">Tag us @ThePixiDust</h2>
          <p className="text-slate-500 max-w-xl mx-auto text-sm md:text-base font-light">Join our community of 50k+ Pixies. Share your set for a chance to win exclusive rewards!</p>
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {posts.map((post) => (
          <div key={post.id} className="group relative aspect-square rounded-[2rem] overflow-hidden bg-white shadow-lg cursor-pointer transition-all hover:shadow-2xl hover:-translate-y-1">
            <img 
              src={post.imageUrl} 
              alt={post.caption}
              className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white space-y-4 p-6">
              <div className="flex gap-8">
                <div className="flex items-center gap-2">
                  <Heart className="w-5 h-5 fill-current" />
                  <span className="text-sm font-bold tracking-tight">{post.likes}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 fill-current" />
                  <span className="text-sm font-bold tracking-tight">{post.comments}</span>
                </div>
              </div>
              <p className="text-xs text-white/90 text-center line-clamp-2 leading-relaxed font-medium italic">{post.caption}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InstagramFeed;
