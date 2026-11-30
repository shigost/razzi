import React, { useState, useRef, useEffect } from 'react';
import { X, Heart, MessageCircle, Send, Camera, MoreVertical, Reply, ThumbsUp } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useTheme } from './ThemeProvider';

interface Comment {
  id: string;
  user: {
    name: string;
    username: string;
    avatar: string;
    isVerified?: boolean;
  };
  text: string;
  timeAgo: string;
  likes: number;
  isLiked: boolean;
  replies?: Comment[];
}

interface CommentsModalProps {
  isOpen: boolean;
  onClose: () => void;
  photo: {
    id: string;
    photographer: string;
    comments: number;
    src: string;
  };
}

export function CommentsModal({ isOpen, onClose, photo }: CommentsModalProps) {
  const { resolvedTheme } = useTheme();
  const [newComment, setNewComment] = useState('');
  const [comments, setComments] = useState<Comment[]>([]);
  const modalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Mock comments data
  const mockComments: Comment[] = [
    {
      id: '1',
      user: {
        name: 'Sarah Chen',
        username: 'sarahc_photo',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5e5?w=100&h=100&fit=crop&crop=face',
        isVerified: true
      },
      text: 'This shot is absolutely stunning! The lighting and composition are perfect. Love how you captured the emotion in their eyes 😍',
      timeAgo: '2h',
      likes: 24,
      isLiked: false,
      replies: [
        {
          id: '1-1',
          user: {
            name: 'Alex Chen',
            username: 'alexchen',
            avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
            isVerified: true
          },
          text: 'Thank you so much! This was such a fun session to shoot ✨',
          timeAgo: '1h',
          likes: 8,
          isLiked: true
        }
      ]
    },
    {
      id: '2',
      user: {
        name: 'Marcus Rivera',
        username: 'marcusshots',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face'
      },
      text: 'The depth of field here is incredible! What lens did you use for this shot?',
      timeAgo: '4h',
      likes: 12,
      isLiked: true
    },
    {
      id: '3',
      user: {
        name: 'Emma Thompson',
        username: 'emmaphoto',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face'
      },
      text: 'Goals! 📸 Your work always inspires me to push my creative boundaries',
      timeAgo: '6h',
      likes: 18,
      isLiked: false
    },
    {
      id: '4',
      user: {
        name: 'David Park',
        username: 'dparkvisuals',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'
      },
      text: 'The way you captured the natural light is phenomenal. This deserves to be in a gallery!',
      timeAgo: '8h',
      likes: 31,
      isLiked: false
    },
    {
      id: '5',
      user: {
        name: 'Lisa Wang',
        username: 'lisawvisuals',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5e5?w=100&h=100&fit=crop&crop=face'
      },
      text: 'Amazing work as always! The subject looks so comfortable and natural',
      timeAgo: '12h',
      likes: 9,
      isLiked: false
    }
  ];

  useEffect(() => {
    if (isOpen) {
      setComments(mockComments);
      // Focus input when modal opens
      setTimeout(() => {
        inputRef.current?.focus();
      }, 300);
    }
  }, [isOpen]);

  const handleLike = (commentId: string) => {
    setComments(prev => prev.map(comment => {
      if (comment.id === commentId) {
        return {
          ...comment,
          isLiked: !comment.isLiked,
          likes: comment.isLiked ? comment.likes - 1 : comment.likes + 1
        };
      }
      // Handle nested replies
      if (comment.replies) {
        return {
          ...comment,
          replies: comment.replies.map(reply => {
            if (reply.id === commentId) {
              return {
                ...reply,
                isLiked: !reply.isLiked,
                likes: reply.isLiked ? reply.likes - 1 : reply.likes + 1
              };
            }
            return reply;
          })
        };
      }
      return comment;
    }));
  };

  const handleSubmitComment = () => {
    if (!newComment.trim()) return;

    const comment: Comment = {
      id: Date.now().toString(),
      user: {
        name: 'You',
        username: 'your_username',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'
      },
      text: newComment,
      timeAgo: 'now',
      likes: 0,
      isLiked: false
    };

    setComments(prev => [comment, ...prev]);
    setNewComment('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmitComment();
    }
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const CommentItem = ({ comment, isReply = false }: { comment: Comment; isReply?: boolean }) => (
    <div className={`flex space-x-3 ${isReply ? 'ml-12 mt-3' : 'mb-4'} social-card-enter`}>
      <div className="relative flex-shrink-0">
        <ImageWithFallback
          src={comment.user.avatar}
          alt={comment.user.name}
          className="w-8 h-8 rounded-full border border-white/20"
        />
        {comment.user.isVerified && (
          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-olo rounded-full border border-background flex items-center justify-center">
            <Camera className="text-jet-black" size={8} />
          </div>
        )}
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="flex items-center space-x-2 mb-1">
          <h4 className="font-medium text-themed-primary text-sm">{comment.user.name}</h4>
          <span className="text-themed-secondary text-xs">@{comment.user.username}</span>
          <span className="text-themed-secondary text-xs">•</span>
          <span className="text-themed-secondary text-xs">{comment.timeAgo}</span>
        </div>
        
        <p className="text-themed-primary text-sm leading-relaxed mb-2">
          {comment.text}
        </p>
        
        <div className="flex items-center space-x-4">
          <button
            onClick={() => handleLike(comment.id)}
            className={`flex items-center space-x-1 transition-all duration-300 ${
              comment.isLiked 
                ? 'text-olo' 
                : 'text-themed-secondary hover:text-themed-primary'
            }`}
          >
            <Heart 
              className={`w-4 h-4 ${comment.isLiked ? 'fill-current' : ''}`} 
            />
            <span className="text-xs">{comment.likes}</span>
          </button>
          
          <button className="flex items-center space-x-1 text-themed-secondary hover:text-themed-primary transition-colors duration-300">
            <Reply className="w-4 h-4" />
            <span className="text-xs">Reply</span>
          </button>
          
          <button className="text-themed-secondary hover:text-themed-primary transition-colors duration-300">
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>
        
        {/* Render replies */}
        {comment.replies && comment.replies.map(reply => (
          <CommentItem key={reply.id} comment={reply} isReply={true} />
        ))}
      </div>
    </div>
  );

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-end justify-center p-4 pb-0"
      onClick={handleBackdropClick}
    >
      {/* Glassmorphism backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md camera-transition" />
      
      {/* Modal container */}
      <div 
        ref={modalRef}
        className="relative w-full max-w-lg bg-glassmorphism border border-glass-border rounded-t-3xl max-h-[85vh] flex flex-col camera-transition overflow-hidden"
        style={{
          background: resolvedTheme === 'dark' 
            ? 'rgba(42, 37, 32, 0.85)' 
            : 'rgba(255, 255, 255, 0.85)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
        }}
      >
        {/* Camera-style header */}
        <div className="relative p-4 border-b border-glass-border">
          {/* Camera aperture decoration */}
          <div className="absolute top-2 left-1/2 transform -translate-x-1/2">
            <div className="w-8 h-1 bg-warm-medium/30 rounded-full"></div>
          </div>
          
          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 camera-button aperture-animation flex items-center justify-center">
                <MessageCircle className="text-warm-dark" size={14} />
              </div>
              <div>
                <h2 className="font-headline text-themed-primary">Comments</h2>
                <p className="text-xs text-themed-secondary">{comments.length} comments</p>
              </div>
            </div>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="w-8 h-8 rounded-full hover:bg-warm-medium/20 transition-all duration-300"
            >
              <X size={18} className="text-themed-secondary" />
            </Button>
          </div>
          
          {/* Camera-style focus corners */}
          <div className="absolute top-4 left-4 w-3 h-3 border-l-2 border-t-2 border-olo/30"></div>
          <div className="absolute top-4 right-4 w-3 h-3 border-r-2 border-t-2 border-olo/30"></div>
        </div>

        {/* Comments list */}
        <div className="flex-1 overflow-y-auto scrollbar-hide p-4 space-y-1">
          {comments.map((comment) => (
            <CommentItem key={comment.id} comment={comment} />
          ))}
          
          {/* Loading indicator for infinite scroll */}
          <div className="flex justify-center py-4">
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-olo rounded-full animate-pulse"></div>
              <div className="w-2 h-2 bg-olo rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
              <div className="w-2 h-2 bg-olo rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
            </div>
          </div>
        </div>

        {/* Comment input */}
        <div className="p-4 border-t border-glass-border">
          <div className="flex items-center space-x-3">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
              alt="Your avatar"
              className="w-8 h-8 rounded-full border border-white/20"
            />
            
            <div className="flex-1 relative">
              <input
                ref={inputRef}
                type="text"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Add a comment..."
                className="w-full bg-glass-input border border-glass-border rounded-full px-4 py-2 text-themed-primary placeholder-themed-secondary text-sm transition-all duration-300 focus:border-olo/50 focus:bg-glass-input-focus"
                style={{
                  background: resolvedTheme === 'dark' 
                    ? 'rgba(45, 45, 45, 0.6)' 
                    : 'rgba(247, 244, 240, 0.6)',
                  backdropFilter: 'blur(10px)',
                }}
              />
              
              {/* Camera-style input indicator */}
              {newComment && (
                <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
                  <div className="w-2 h-2 bg-olo rounded-full animate-pulse"></div>
                </div>
              )}
            </div>
            
            <Button
              onClick={handleSubmitComment}
              disabled={!newComment.trim()}
              className={`w-10 h-10 rounded-full transition-all duration-300 ${
                newComment.trim()
                  ? 'bg-olo hover:bg-olo/90 text-jet-black'
                  : 'bg-warm-medium/20 text-themed-secondary cursor-not-allowed'
              }`}
            >
              <Send size={16} />
            </Button>
          </div>
          
          {/* Camera-style bottom decoration */}
          <div className="flex justify-center mt-3">
            <div className="flex items-center space-x-1">
              <div className="w-1 h-1 bg-olo/50 rounded-full"></div>
              <div className="w-1 h-1 bg-aperture-gold/50 rounded-full"></div>
              <div className="w-1 h-1 bg-shutter-copper/50 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Glassmorphism edge effects */}
        <div className="absolute inset-0 rounded-t-3xl pointer-events-none">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-olo/30 to-transparent"></div>
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-warm-medium/30 to-transparent"></div>
          <div className="absolute top-0 bottom-0 left-0 w-px bg-gradient-to-b from-transparent via-olo/20 to-transparent"></div>
          <div className="absolute top-0 bottom-0 right-0 w-px bg-gradient-to-b from-transparent via-olo/20 to-transparent"></div>
        </div>
      </div>
    </div>
  );
}