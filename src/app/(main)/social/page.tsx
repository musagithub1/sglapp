'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, PanInfo } from 'framer-motion';
import {
  ThumbsUp,
  ThumbsDown,
  Heart,
  MessageCircle,
  Share2,
  Plus,
  Users,
  UserPlus,
  MoreHorizontal,
  Link as LinkIcon,
  Image as ImageIcon,
  X,
  Send,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { Layout, Page, Section } from '@/components/layout';
import {
  Card,
  CardContent,
  Button,
  Avatar,
  Badge,
  Input,
  Modal,
  ModalFooter,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  Select,
} from '@/components/ui';
import { useAuth } from '@/contexts/AuthContext';
import { cn, formatNumber, formatDistanceToNow } from '@/lib/utils';

type Post = {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  text: string;
  imageURL: string | null;
  externalLink?: string;
  likesCount: number;
  dislikesCount: number;
  savesCount: number;
  commentsCount: number;
  createdAt: Date;
  privacy: 'everyone' | 'friends' | 'only_me';
  userReaction: 'like' | 'dislike' | 'save' | null;
};

// Mock posts data
const mockPosts: Post[] = [
  {
    id: '1',
    authorId: 'u1',
    authorName: '@dragon_master',
    authorAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80',
    text: 'Just evolved my Dragon Warrior to Diamond! 💎 This collection is amazing!',
    imageURL: 'https://images.unsplash.com/photo-1577493340887-b7bfff550145?w=600&q=80',
    likesCount: 42,
    dislikesCount: 2,
    savesCount: 15,
    commentsCount: 8,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    privacy: 'everyone' as const,
    userReaction: null as 'like' | 'dislike' | 'save' | null,
  },
  {
    id: '2',
    authorId: 'u2',
    authorName: '@card_collector',
    authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
    text: 'Looking for Shadow Knight trades! DM me if interested 🔥',
    imageURL: null,
    externalLink: 'https://sglapp.com/marketplace',
    likesCount: 18,
    dislikesCount: 0,
    savesCount: 5,
    commentsCount: 12,
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
    privacy: 'friends' as const,
    userReaction: 'like',
  },
  {
    id: '3',
    authorId: 'u3',
    authorName: '@epic_hunter',
    authorAvatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&q=80',
    text: 'Finally completed the Mystic Mages album! 🎉 Took me 3 months but worth it!',
    imageURL: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&q=80',
    likesCount: 156,
    dislikesCount: 3,
    savesCount: 45,
    commentsCount: 32,
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
    privacy: 'everyone' as const,
    userReaction: 'save',
  },
];

// Mock friends data
const mockFriends = [
  {
    id: 'f1',
    username: '@dragon_master',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80',
    status: 'online',
    totalCards: 245,
  },
  {
    id: 'f2',
    username: '@card_collector',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
    status: 'offline',
    totalCards: 189,
  },
  {
    id: 'f3',
    username: '@epic_hunter',
    avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&q=80',
    status: 'online',
    totalCards: 312,
  },
];

// Mock friend requests
const mockRequests = [
  {
    id: 'r1',
    username: '@new_collector',
    avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcabd36?w=100&q=80',
    mutualFriends: 3,
  },
  {
    id: 'r2',
    username: '@card_fan',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
    mutualFriends: 1,
  },
];

interface PostCardProps {
  post: typeof mockPosts[0];
  onReact: (postId: string, reaction: 'like' | 'dislike' | 'save') => void;
}

function PostCard({ post, onReact }: PostCardProps) {
  const [showComments, setShowComments] = useState(false);
  const [comment, setComment] = useState('');

  return (
    <Card variant="glass" padding="none" className="overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4 pb-2">
        <div className="flex items-center gap-3">
          <Avatar src={post.authorAvatar} fallback={post.authorName} size="md" />
          <div>
            <p className="font-medium text-white">{post.authorName}</p>
            <p className="text-xs text-dark-400">
              {formatDistanceToNow(post.createdAt)}
            </p>
          </div>
        </div>
        <button className="p-2 text-dark-400 hover:text-white rounded-lg hover:bg-dark-700">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>

      {/* Content */}
      <div className="px-4 pb-3">
        <p className="text-dark-200">{post.text}</p>
        {post.externalLink && (
          <a
            href={post.externalLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 mt-2 text-primary-400 text-sm hover:underline"
          >
            <LinkIcon className="w-4 h-4" />
            {post.externalLink}
          </a>
        )}
      </div>

      {/* Image */}
      {post.imageURL && (
        <div className="relative aspect-video">
          <Image
            src={post.imageURL}
            alt="Post image"
            fill
            className="object-cover"
          />
        </div>
      )}

      {/* Stats */}
      <div className="flex items-center gap-4 px-4 py-2 text-sm text-dark-400">
        <span>{formatNumber(post.likesCount)} likes</span>
        <span>{formatNumber(post.commentsCount)} comments</span>
        <span>{formatNumber(post.savesCount)} saves</span>
      </div>

      {/* Actions */}
      <div className="flex items-center border-t border-dark-700">
        <button
          onClick={() => onReact(post.id, 'like')}
          className={cn(
            'flex-1 flex items-center justify-center gap-2 py-3 transition-colors',
            post.userReaction === 'like'
              ? 'text-green-500'
              : 'text-dark-400 hover:text-green-500'
          )}
        >
          <ThumbsUp className="w-5 h-5" />
          <span className="text-sm">Like</span>
        </button>
        <button
          onClick={() => onReact(post.id, 'dislike')}
          className={cn(
            'flex-1 flex items-center justify-center gap-2 py-3 transition-colors',
            post.userReaction === 'dislike'
              ? 'text-red-500'
              : 'text-dark-400 hover:text-red-500'
          )}
        >
          <ThumbsDown className="w-5 h-5" />
          <span className="text-sm">Dislike</span>
        </button>
        <button
          onClick={() => onReact(post.id, 'save')}
          className={cn(
            'flex-1 flex items-center justify-center gap-2 py-3 transition-colors',
            post.userReaction === 'save'
              ? 'text-pink-500'
              : 'text-dark-400 hover:text-pink-500'
          )}
        >
          <Heart className="w-5 h-5" fill={post.userReaction === 'save' ? 'currentColor' : 'none'} />
          <span className="text-sm">Save</span>
        </button>
        <button
          onClick={() => setShowComments(!showComments)}
          className="flex-1 flex items-center justify-center gap-2 py-3 text-dark-400 hover:text-primary-400 transition-colors"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="text-sm">Comment</span>
        </button>
      </div>

      {/* Comments Section */}
      <AnimatePresence>
        {showComments && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-dark-700 overflow-hidden"
          >
            <div className="p-4">
              <div className="flex gap-2">
                <Input
                  placeholder="Write a comment..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="flex-1"
                />
                <Button size="icon" disabled={!comment.trim()}>
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
}

export default function SocialPage() {
  const { user } = useAuth();
  const [posts, setPosts] = useState(mockPosts);
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [newPostText, setNewPostText] = useState('');
  const [newPostPrivacy, setNewPostPrivacy] = useState('everyone');

  const handleReact = (postId: string, reaction: 'like' | 'dislike' | 'save') => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id === postId) {
          const currentReaction = post.userReaction;
          const newReaction = currentReaction === reaction ? null : reaction;
          
          return {
            ...post,
            userReaction: newReaction,
            likesCount: post.likesCount + (reaction === 'like' ? (newReaction === 'like' ? 1 : currentReaction === 'like' ? -1 : 0) : 0),
            dislikesCount: post.dislikesCount + (reaction === 'dislike' ? (newReaction === 'dislike' ? 1 : currentReaction === 'dislike' ? -1 : 0) : 0),
            savesCount: post.savesCount + (reaction === 'save' ? (newReaction === 'save' ? 1 : currentReaction === 'save' ? -1 : 0) : 0),
          };
        }
        return post;
      })
    );
  };

  const handleCreatePost = () => {
    if (!newPostText.trim()) return;

    const newPost = {
      id: `new-${Date.now()}`,
      authorId: user?.id || '',
      authorName: user?.username || '@user',
      authorAvatar: user?.photoURL || '',
      text: newPostText,
      imageURL: null,
      likesCount: 0,
      dislikesCount: 0,
      savesCount: 0,
      commentsCount: 0,
      createdAt: new Date(),
      privacy: newPostPrivacy as 'everyone' | 'friends' | 'only_me',
      userReaction: null,
    };

    setPosts([newPost, ...posts]);
    setNewPostText('');
    setShowCreatePost(false);
    toast.success('Post created!');
  };

  const handleAcceptRequest = (requestId: string) => {
    toast.success('Friend request accepted!');
  };

  const handleRejectRequest = (requestId: string) => {
    toast.success('Friend request rejected');
  };

  return (
    <Layout
      headerProps={{
        title: 'Social',
        showBack: true,
        showNotifications: true,
      }}
    >
      <Page>
        <Tabs defaultValue="feed">
          <TabsList className="w-full">
            <TabsTrigger value="feed" className="flex-1">
              Feed
            </TabsTrigger>
            <TabsTrigger value="friends" className="flex-1">
              Friends
            </TabsTrigger>
            <TabsTrigger value="requests" className="flex-1">
              Requests
              {mockRequests.length > 0 && (
                <Badge variant="danger" size="sm" className="ml-1">
                  {mockRequests.length}
                </Badge>
              )}
            </TabsTrigger>
          </TabsList>

          {/* Feed Tab */}
          <TabsContent value="feed">
            {/* Create Post Button */}
            <Card
              variant="glass"
              className="mb-4 cursor-pointer"
              onClick={() => setShowCreatePost(true)}
            >
              <CardContent className="flex items-center gap-3">
                <Avatar src={user?.photoURL} fallback={user?.username} size="md" />
                <div className="flex-1 py-2 px-4 bg-dark-700 rounded-xl text-dark-400">
                  What&apos;s on your mind?
                </div>
                <Button size="icon" variant="ghost">
                  <ImageIcon className="w-5 h-5" />
                </Button>
              </CardContent>
            </Card>

            {/* Posts */}
            <div className="space-y-4">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} onReact={handleReact} />
              ))}
            </div>
          </TabsContent>

          {/* Friends Tab */}
          <TabsContent value="friends">
            <div className="space-y-3">
              {mockFriends.map((friend) => (
                <Card key={friend.id} variant="glass">
                  <CardContent className="flex items-center gap-3">
                    <div className="relative">
                      <Avatar src={friend.avatar} fallback={friend.username} size="lg" />
                      <span
                        className={cn(
                          'absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-dark-800',
                          friend.status === 'online' ? 'bg-green-500' : 'bg-dark-500'
                        )}
                      />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-white">{friend.username}</p>
                      <p className="text-sm text-dark-400">{friend.totalCards} cards</p>
                    </div>
                    <Button variant="ghost" size="sm">
                      View Profile
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Requests Tab */}
          <TabsContent value="requests">
            {mockRequests.length > 0 ? (
              <div className="space-y-3">
                {mockRequests.map((request) => (
                  <Card key={request.id} variant="glass">
                    <CardContent className="flex items-center gap-3">
                      <Avatar src={request.avatar} fallback={request.username} size="lg" />
                      <div className="flex-1">
                        <p className="font-medium text-white">{request.username}</p>
                        <p className="text-sm text-dark-400">
                          {request.mutualFriends} mutual friends
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          onClick={() => handleAcceptRequest(request.id)}
                        >
                          Accept
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRejectRequest(request.id)}
                        >
                          Reject
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <UserPlus className="w-12 h-12 text-dark-600 mx-auto mb-3" />
                <p className="text-dark-400">No pending requests</p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </Page>

      {/* Create Post Modal */}
      <Modal
        isOpen={showCreatePost}
        onClose={() => setShowCreatePost(false)}
        title="Create Post"
        size="lg"
      >
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <Avatar src={user?.photoURL} fallback={user?.username} size="md" />
            <div className="flex-1">
              <p className="font-medium text-white">{user?.username}</p>
              <Select
                value={newPostPrivacy}
                onChange={(e) => setNewPostPrivacy(e.target.value)}
                options={[
                  { value: 'everyone', label: 'Everyone' },
                  { value: 'friends', label: 'Friends only' },
                  { value: 'only_me', label: 'Only me' },
                ]}
                className="mt-1"
              />
            </div>
          </div>

          <textarea
            placeholder="What's on your mind?"
            value={newPostText}
            onChange={(e) => setNewPostText(e.target.value)}
            className="w-full h-32 bg-dark-700 border border-dark-600 rounded-xl px-4 py-3 text-white placeholder-dark-400 focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
          />

          <div className="flex gap-2">
            <Button variant="outline" size="sm" leftIcon={<ImageIcon className="w-4 h-4" />}>
              Add Image
            </Button>
            <Button variant="outline" size="sm" leftIcon={<LinkIcon className="w-4 h-4" />}>
              Add Link
            </Button>
          </div>
        </div>

        <ModalFooter className="-mx-4 -mb-4 mt-4">
          <Button variant="ghost" onClick={() => setShowCreatePost(false)}>
            Cancel
          </Button>
          <Button onClick={handleCreatePost} disabled={!newPostText.trim()}>
            Post
          </Button>
        </ModalFooter>
      </Modal>
    </Layout>
  );
}
