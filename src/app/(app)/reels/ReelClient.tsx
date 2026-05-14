"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./reels.module.css";
import { Heart, MessageCircle, Share2 } from "lucide-react";
import { toggleLike } from "../feed/actions";

type ReelProps = {
  post: any;
  currentUserId: string;
};

export default function ReelClient({ post, currentUserId }: ReelProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLiked, setIsLiked] = useState(post.likes.some((l: any) => l.userId === currentUserId));
  const [likeCount, setLikeCount] = useState(post.likes.length);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            videoRef.current?.play().catch(e => console.log("Auto-play prevented", e));
          } else {
            videoRef.current?.pause();
          }
        });
      },
      { threshold: 0.6 } // Play when 60% of the video is visible
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
    };
  }, []);

  const handleLike = async () => {
    setIsLiked(!isLiked);
    setLikeCount(isLiked ? likeCount - 1 : likeCount + 1);
    await toggleLike(post.id);
  };

  const isVideo = post.mediaType === "VIDEO";

  return (
    <div className={styles.reelWrapper} ref={containerRef}>
      {isVideo ? (
        <video 
          ref={videoRef}
          src={post.mediaUrl} 
          className={styles.media}
          loop
          muted // Muted to allow auto-play in most browsers without user interaction
          playsInline
        />
      ) : (
        <img 
          src={post.mediaUrl} 
          alt="Post media" 
          className={styles.media}
        />
      )}

      <div className={styles.overlay}>
        <div className={styles.info}>
          <div className={styles.author}>
            <div className={styles.avatar}>
              {post.author.name?.[0]?.toUpperCase() || "U"}
            </div>
            {post.author.name}
          </div>
          <p className={styles.caption}>{post.content}</p>
        </div>

        <div className={styles.actions}>
          <button className={`${styles.actionButton} ${isLiked ? styles.liked : ""}`} onClick={handleLike}>
            <Heart size={28} fill={isLiked ? "currentColor" : "none"} />
            <span className={styles.actionText}>{likeCount}</span>
          </button>
          
          <button className={styles.actionButton}>
            <MessageCircle size={28} />
            <span className={styles.actionText}>{post._count?.comments || 0}</span>
          </button>

          <button className={styles.actionButton}>
            <Share2 size={28} />
            <span className={styles.actionText}>Share</span>
          </button>
        </div>
      </div>
    </div>
  );
}
