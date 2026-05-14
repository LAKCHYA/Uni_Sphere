import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { notFound } from "next/navigation";
import styles from "./profile.module.css";
import { formatDistanceToNow } from "date-fns";
import { Heart, MessageSquare } from "lucide-react";

export default async function ProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const session = await getServerSession(authOptions);
  const { id } = await params;
  
  const user = await prisma.user.findUnique({
    where: { id },
    include: {
      posts: {
        orderBy: { createdAt: "desc" },
        include: {
          likes: true,
          _count: {
            select: { comments: true }
          }
        }
      },
      _count: {
        select: {
          posts: true,
          events: true,
        }
      }
    }
  });

  if (!user) {
    notFound();
  }

  const isOwnProfile = session?.user?.id === user.id;

  return (
    <div className={styles.container}>
      <div className={styles.profileCard}>
        <div className={styles.coverPhoto}></div>
        <div className={styles.profileInfo}>
          <div className={styles.avatarContainer}>
            {user.name?.[0]?.toUpperCase() || "U"}
          </div>
          
          <div className={styles.profileHeader}>
            <div>
              <h1 className={styles.name}>{user.name}</h1>
              <div className={styles.email}>{user.email}</div>
            </div>
            
            {isOwnProfile && (
              <button className="btn btn-primary" style={{ padding: "0.5rem 1rem", fontSize: "0.9rem" }}>
                Edit Profile
              </button>
            )}
          </div>
          
          {user.bio && user.bio.length < 100 && ( // Just to hide the hashed password which we stored in bio
            <p className={styles.bio}>{user.bio}</p>
          )}
          
          <div className={styles.stats}>
            <div className={styles.statItem}>
              <span className={styles.statValue}>{user._count.posts}</span>
              <span className={styles.statLabel}>Posts</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statValue}>{user._count.events}</span>
              <span className={styles.statLabel}>Events Hosted</span>
            </div>
          </div>
        </div>
      </div>

      <h2 className={styles.sectionTitle}>Activity</h2>
      
      <div className={styles.feed}>
        {user.posts.length > 0 ? (
          user.posts.map(post => (
            <div key={post.id} className={styles.postCard}>
              <div className={styles.postHeader}>
                <div className={styles.postAvatar}>
                  {user.name?.[0]?.toUpperCase() || "U"}
                </div>
                <div className={styles.authorInfo}>
                  <div className={styles.authorName}>{user.name}</div>
                  <div className={styles.postDate}>{formatDistanceToNow(post.createdAt, { addSuffix: true })}</div>
                </div>
              </div>
              
              <div className={styles.postContent}>
                {post.content}
              </div>
              
              <div className={styles.postActions}>
                <div className={styles.actionBtn}>
                  <Heart size={20} />
                  {post.likes.length}
                </div>
                
                <div className={styles.actionBtn}>
                  <MessageSquare size={20} />
                  {post._count.comments}
                </div>
              </div>
            </div>
          ))
        ) : (
          <p style={{ color: "var(--color-text-muted)", textAlign: "center", padding: "2rem" }}>
            No posts yet.
          </p>
        )}
      </div>
    </div>
  );
}
