import { useState, useEffect } from 'react';
import { 
  Users, 
  Heart, 
  MessageCircle, 
  Share2, 
  Trophy,
  Flame,
  Dumbbell,
  Target,
  Plus,
  Search,
  Check
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useAuth } from '@/contexts/AuthContext';
import { addSocialPost, getSocialPosts, likeSocialPost, type SocialPost } from '@/lib/firebase';
import { toast } from 'sonner';

interface User {
  id: string;
  name: string;
  avatar: string;
  streak: number;
  workouts: number;
  isFollowing?: boolean;
}

interface Post {
  id: string;
  user: User;
  type: 'workout' | 'achievement' | 'progress' | 'milestone';
  content: string;
  image?: string;
  likes: number;
  comments: number;
  timestamp: string;
  isLiked?: boolean;
  createdAt?: Date;
}

interface Comment {
  id: string;
  user: User;
  content: string;
  timestamp: string;
}

// Mock data
const mockUsers: User[] = [
  { id: '1', name: 'Anna Svensson', avatar: '', streak: 45, workouts: 156, isFollowing: true },
  { id: '2', name: 'Johan Andersson', avatar: '', streak: 23, workouts: 89, isFollowing: true },
  { id: '3', name: 'Lisa Eriksson', avatar: '', streak: 67, workouts: 234, isFollowing: false },
  { id: '4', name: 'Marcus Nilsson', avatar: '', streak: 12, workouts: 45, isFollowing: false },
  { id: '5', name: 'Emma Johansson', avatar: '', streak: 89, workouts: 312, isFollowing: true },
];

const mockPosts: Post[] = [
  {
    id: '1',
    user: mockUsers[0],
    type: 'workout',
    content: 'Krossade ben-dagen idag! 140kg i squats',
    likes: 24,
    comments: 5,
    timestamp: '2 timmar sedan',
    isLiked: true
  },
  {
    id: '2',
    user: mockUsers[1],
    type: 'achievement',
    content: 'Nytt personligt rekord på bänkpress! 100kg x 5 reps',
    likes: 42,
    comments: 8,
    timestamp: '4 timmar sedan'
  },
  {
    id: '3',
    user: mockUsers[4],
    type: 'milestone',
    content: '100 dagar i rad! Tack för allt stöd alla',
    likes: 89,
    comments: 15,
    timestamp: '6 timmar sedan',
    isLiked: true
  },
  {
    id: '4',
    user: mockUsers[2],
    type: 'progress',
    content: 'Framsteg senaste månaden! -2kg och mycket starkare',
    likes: 31,
    comments: 7,
    timestamp: '8 timmar sedan'
  },
];

const mockComments: Comment[] = [
  { id: '1', user: mockUsers[1], content: 'Sjukt starkt!', timestamp: '1 timme sedan' },
  { id: '2', user: mockUsers[2], content: 'Grattis! Fortsätt så', timestamp: '30 minuter sedan' },
];

export function Social() {
  const { user, userProfile } = useAuth();
  const [posts, setPosts] = useState<Post[]>(mockPosts);
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [showNewPost, setShowNewPost] = useState(false);
  const [showComments, setShowComments] = useState<string | null>(null);
  const [showFindFriends, setShowFindFriends] = useState(false);
  const [newPostContent, setNewPostContent] = useState('');
  const [newComment, setNewComment] = useState('');
  const [activeTab, setActiveTab] = useState<'feed' | 'friends'>('feed');
  const [postType, setPostType] = useState<'workout' | 'achievement' | 'progress' | 'milestone'>('workout');

  // Load posts from Firestore
  useEffect(() => {
    const loadPosts = async () => {
      try {
        const { posts: firestorePosts, error } = await getSocialPosts(20);
        if (error) {
          console.error('Error loading posts:', error);
          return;
        }
        
        // Convert Firestore posts to our Post format
        const formattedPosts: Post[] = firestorePosts.map((fp: SocialPost) => ({
          id: fp.id || '',
          user: {
            id: fp.userId,
            name: fp.userName,
            avatar: fp.userAvatar || '',
            streak: 0,
            workouts: 0
          },
          type: fp.type,
          content: fp.content,
          image: fp.image,
          likes: fp.likes || 0,
          comments: fp.commentCount || 0,
          timestamp: fp.createdAt?.toDate ? formatTimeAgo(fp.createdAt.toDate()) : 'Nyss',
          isLiked: fp.likedBy?.includes(user?.uid || '')
        }));
        
        // Merge with mock posts for now
        setPosts([...formattedPosts, ...mockPosts]);
      } catch (error) {
        console.error('Error loading posts:', error);
      }
    };
    
    loadPosts();
  }, [user]);

  const handleLike = async (postId: string) => {
    if (!user) {
      toast.error('Du måste vara inloggad för att gilla inlägg');
      return;
    }
    
    // Optimistic update
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          likes: post.isLiked ? post.likes - 1 : post.likes + 1,
          isLiked: !post.isLiked
        };
      }
      return post;
    }));
    
    // Save to Firestore
    const { error } = await likeSocialPost(postId, user.uid);
    if (error) {
      toast.error('Kunde inte spara like');
      // Revert on error
      setPosts(posts.map(post => {
        if (post.id === postId) {
          return {
            ...post,
            likes: post.isLiked ? post.likes + 1 : post.likes - 1,
            isLiked: !post.isLiked
          };
        }
        return post;
      }));
    }
  };

  const handleFollow = (userId: string) => {
    setUsers(users.map(user => {
      if (user.id === userId) {
        return { ...user, isFollowing: !user.isFollowing };
      }
      return user;
    }));
  };

  const handleCreatePost = async () => {
    if (!user) {
      toast.error('Du måste vara inloggad för att skapa inlägg');
      return;
    }
    
    if (newPostContent.trim()) {
      const { id, error } = await addSocialPost({
        userId: user.uid,
        userName: userProfile?.displayName || user.displayName || 'Anonym',
        userAvatar: userProfile?.photoURL || user.photoURL || '',
        type: postType,
        content: newPostContent
      });
      
      if (error) {
        toast.error('Kunde inte skapa inlägg', { description: error });
        return;
      }
      
      // Add to local state
      const newPost: Post = {
        id: id || Date.now().toString(),
        user: { 
          id: user.uid, 
          name: userProfile?.displayName || user.displayName || 'Du', 
          avatar: userProfile?.photoURL || '', 
          streak: userProfile?.stats?.currentStreak || 0, 
          workouts: userProfile?.stats?.totalWorkouts || 0 
        },
        type: postType,
        content: newPostContent,
        likes: 0,
        comments: 0,
        timestamp: 'Just nu'
      };
      setPosts([newPost, ...posts]);
      setNewPostContent('');
      setPostType('workout');
      setShowNewPost(false);
      toast.success('Inlägg skapat!');
    }
  };

  const handleAddComment = () => {
    if (newComment.trim() && showComments) {
      // In a full implementation, this would save to Firestore
      toast.success('Kommentar tillagd!');
      setNewComment('');
    }
  };

  // Format timestamp to "X time ago"
  const formatTimeAgo = (date: Date): string => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    
    if (minutes < 1) return 'Just nu';
    if (minutes < 60) return `${minutes} minuter sedan`;
    if (hours < 24) return `${hours} timmar sedan`;
    if (days < 7) return `${days} dagar sedan`;
    return date.toLocaleDateString('sv-SE');
  };

  const getPostIcon = (type: string) => {
    switch (type) {
      case 'workout': return <Dumbbell className="w-4 h-4" />;
      case 'achievement': return <Trophy className="w-4 h-4" />;
      case 'milestone': return <Flame className="w-4 h-4" />;
      case 'progress': return <Target className="w-4 h-4" />;
      default: return <Dumbbell className="w-4 h-4" />;
    }
  };

  const getPostColor = (type: string) => {
    switch (type) {
      case 'workout': return 'bg-orange-100 text-orange-600';
      case 'achievement': return 'bg-yellow-100 text-yellow-600';
      case 'milestone': return 'bg-red-100 text-red-600';
      case 'progress': return 'bg-green-100 text-green-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-1 flex items-center gap-2">
              <Users className="w-8 h-8 text-orange-500" />
              Community
            </h1>
            <p className="text-gray-500">Dela dina framsteg med andra</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setShowFindFriends(true)}>
              <Search className="w-4 h-4 mr-2" />
              Hitta vänner
            </Button>
            <Button className="btn-primary" onClick={() => setShowNewPost(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Nytt inlägg
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setActiveTab('feed')}
            className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all ${
              activeTab === 'feed'
                ? 'bg-orange-500 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-100'
            }`}
          >
            Flöde
          </button>
          <button
            onClick={() => setActiveTab('friends')}
            className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all ${
              activeTab === 'friends'
                ? 'bg-orange-500 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-100'
            }`}
          >
            Vänner
          </button>
        </div>

        {activeTab === 'feed' ? (
          /* Feed */
          <div className="space-y-4">
            {posts.map((post) => (
              <div key={post.id} className="bg-white rounded-2xl p-5 border border-gray-100">
                {/* Post Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-12 h-12">
                      <AvatarFallback className="bg-orange-100 text-orange-600 font-semibold">
                        {post.user.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold text-gray-900">{post.user.name}</p>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <Flame className="w-3 h-3 text-orange-500" />
                          {post.user.streak} dagar
                        </span>
                        <span>•</span>
                        <span>{post.timestamp}</span>
                      </div>
                    </div>
                  </div>
                  <div className={`px-3 py-1 rounded-full flex items-center gap-1 ${getPostColor(post.type)}`}>
                    {getPostIcon(post.type)}
                    <span className="text-xs font-medium capitalize">{post.type}</span>
                  </div>
                </div>

                {/* Post Content */}
                <p className="text-gray-800 mb-4">{post.content}</p>

                {/* Post Image Placeholder */}
                <div className="aspect-video bg-gradient-to-br from-orange-100 to-orange-200 rounded-xl flex items-center justify-center mb-4">
                  {post.type === 'workout' && <Dumbbell className="w-16 h-16 text-orange-400" />}
                  {post.type === 'achievement' && <Trophy className="w-16 h-16 text-yellow-400" />}
                  {post.type === 'milestone' && <Flame className="w-16 h-16 text-red-400" />}
                  {post.type === 'progress' && <Target className="w-16 h-16 text-green-400" />}
                </div>

                {/* Post Actions */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => handleLike(post.id)}
                      className={`flex items-center gap-2 transition-colors ${
                        post.isLiked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'
                      }`}
                    >
                      <Heart className={`w-5 h-5 ${post.isLiked ? 'fill-current' : ''}`} />
                      <span className="text-sm">{post.likes}</span>
                    </button>
                    <button 
                      onClick={() => setShowComments(post.id)}
                      className="flex items-center gap-2 text-gray-500 hover:text-blue-500 transition-colors"
                    >
                      <MessageCircle className="w-5 h-5" />
                      <span className="text-sm">{post.comments}</span>
                    </button>
                    <button className="flex items-center gap-2 text-gray-500 hover:text-green-500 transition-colors">
                      <Share2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Friends List */
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-5 border border-gray-100">
              <h3 className="font-semibold text-gray-900 mb-4">Dina vänner</h3>
              <div className="space-y-4">
                {users.filter(u => u.isFollowing).map((user) => (
                  <div key={user.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar className="w-12 h-12">
                        <AvatarFallback className="bg-gray-100 text-gray-600 font-semibold">
                          {user.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold text-gray-900">{user.name}</p>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <Flame className="w-3 h-3 text-orange-500" />
                            {user.streak} dagar
                          </span>
                          <span>•</span>
                          <span>{user.workouts} pass</span>
                        </div>
                      </div>
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleFollow(user.id)}
                    >
                      <Check className="w-4 h-4 mr-1" />
                      Följer
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-gray-100">
              <h3 className="font-semibold text-gray-900 mb-4">Förslag</h3>
              <div className="space-y-4">
                {users.filter(u => !u.isFollowing).map((user) => (
                  <div key={user.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar className="w-12 h-12">
                        <AvatarFallback className="bg-gray-100 text-gray-600 font-semibold">
                          {user.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold text-gray-900">{user.name}</p>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <Flame className="w-3 h-3 text-orange-500" />
                            {user.streak} dagar
                          </span>
                          <span>•</span>
                          <span>{user.workouts} pass</span>
                        </div>
                      </div>
                    </div>
                    <Button 
                      size="sm"
                      onClick={() => handleFollow(user.id)}
                    >
                      <Plus className="w-4 h-4 mr-1" />
                      Följ
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* New Post Dialog */}
        <Dialog open={showNewPost} onOpenChange={setShowNewPost}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Nytt inlägg</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              {/* Post Type Selection */}
              <div className="grid grid-cols-2 gap-2">
                {[
                  { type: 'workout', icon: Dumbbell, label: 'Träning' },
                  { type: 'achievement', icon: Trophy, label: 'Prestation' },
                  { type: 'milestone', icon: Flame, label: 'Milstolpe' },
                  { type: 'progress', icon: Target, label: 'Framsteg' }
                ].map(({ type, icon: Icon, label }) => (
                  <button
                    key={type}
                    onClick={() => setPostType(type as typeof postType)}
                    className={`py-2 px-3 rounded-lg border-2 text-sm font-medium transition-all flex items-center justify-center gap-2 ${
                      postType === type
                        ? 'border-orange-500 bg-orange-50 text-orange-700'
                        : 'border-gray-200 hover:border-orange-200'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {label}
                  </button>
                ))}
              </div>
              
              <textarea
                value={newPostContent}
                onChange={(e) => setNewPostContent(e.target.value)}
                placeholder="Dela dina framsteg..."
                className="w-full h-32 p-4 border border-gray-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
              />
              <Button 
                className="w-full btn-primary" 
                onClick={handleCreatePost}
                disabled={!newPostContent.trim() || !user}
              >
                {user ? 'Publicera' : 'Logga in för att publicera'}
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Find Friends Dialog */}
        <Dialog open={showFindFriends} onOpenChange={setShowFindFriends}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Hitta vänner</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <Input placeholder="Sök efter namn..." />
              <div className="space-y-3 max-h-80 overflow-y-auto">
                {users.map((user) => (
                  <div key={user.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <Avatar className="w-10 h-10">
                        <AvatarFallback className="bg-gray-200 text-gray-600 font-semibold text-sm">
                          {user.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-gray-900">{user.name}</p>
                        <p className="text-xs text-gray-500">{user.workouts} träningspass</p>
                      </div>
                    </div>
                    <Button 
                      size="sm"
                      variant={user.isFollowing ? 'outline' : 'default'}
                      onClick={() => handleFollow(user.id)}
                    >
                      {user.isFollowing ? (
                        <>
                          <Check className="w-4 h-4 mr-1" />
                          Följer
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4 mr-1" />
                          Följ
                        </>
                      )}
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Comments Dialog */}
        <Dialog open={!!showComments} onOpenChange={() => setShowComments(null)}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Kommentarer</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-4 max-h-80 overflow-y-auto">
                {mockComments.map((comment) => (
                  <div key={comment.id} className="flex gap-3">
                    <Avatar className="w-10 h-10">
                      <AvatarFallback className="bg-gray-100 text-gray-600 font-semibold text-sm">
                        {comment.user.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="bg-gray-100 rounded-2xl rounded-tl-none px-4 py-2">
                        <p className="font-medium text-sm text-gray-900">{comment.user.name}</p>
                        <p className="text-gray-700">{comment.content}</p>
                      </div>
                      <p className="text-xs text-gray-400 mt-1">{comment.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <Input
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Skriv en kommentar..."
                />
                <Button onClick={handleAddComment}>
                  <MessageCircle className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
