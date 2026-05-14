import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import styles from "./feed.module.css";
import { createPost, toggleLike } from "./actions";
import { Heart, MessageSquare } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

export default async function FeedPage() {
  const session = await getServerSession(authOptions);
  
  const posts = await prisma.post.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      author: true,
      likes: true,
      _count: {
        select: { comments: true }
      }
    }
  });

  return (
    <div className={styles.container}>
      <h1 className={styles.header}>Campus Feed</h1>
      
      <div className={styles.createPostCard}>
        <form action={createPost}>
          <textarea 
            name="content"
            className={styles.postInput} 
            placeholder="What's happening on campus?"
            required
          />
          <div className={styles.createPostFooter}>
            <button type="submit" className="btn btn-primary">Post</button>
          </div>
        </form>
      </div>

      <div className={styles.feed}>
        {posts.map(post => {
          const isLikedByMe = post.likes.some(like => like.userId === session?.user?.id);
          
          return (
            <div key={post.id} className={styles.postCard}>
              <div className={styles.postHeader}>
                <div className={styles.avatar}>
                  {post.author.name?.[0]?.toUpperCase() || "U"}
                </div>
                <div className={styles.authorInfo}>
                  <div className={styles.authorName}>{post.author.name}</div>
                  <div className={styles.postDate}>{formatDistanceToNow(post.createdAt, { addSuffix: true })}</div>
                </div>
              </div>
              
              <div className={styles.postContent}>
                {post.content}
              </div>
              
              <div className={styles.postActions}>
                <form action={async () => {
                  "use server";
                  await toggleLike(post.id);
                }}>
                  <button className={`${styles.actionBtn} ${isLikedByMe ? styles.liked : ""}`}>
                    <Heart size={20} fill={isLikedByMe ? "currentColor" : "none"} />
                    {post.likes.length}
                  </button>
                </form>
                
                <button className={styles.actionBtn}>
                  <MessageSquare size={20} />
                  {post._count.comments}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
