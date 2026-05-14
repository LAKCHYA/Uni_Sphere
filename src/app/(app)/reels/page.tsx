import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import styles from "./reels.module.css";
import ReelClient from "./ReelClient";

export default async function ReelsPage() {
  const session = await getServerSession(authOptions);
  const currentUserId = session?.user?.id;

  if (!currentUserId) {
    return null;
  }

  // Fetch only posts that have a mediaUrl to show in the Reels feed
  const reels = await prisma.post.findMany({
    where: {
      mediaUrl: {
        not: null
      }
    },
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
    <div style={{ display: "flex", justifyContent: "center", width: "100%", height: "100%" }}>
      <div className={styles.reelsContainer}>
        {reels.length > 0 ? (
          reels.map((reel) => (
            <ReelClient key={reel.id} post={reel} currentUserId={currentUserId} />
          ))
        ) : (
          <div className={styles.noReels}>
            <p>No Campus Reels yet. Be the first to share a moment!</p>
          </div>
        )}
      </div>
    </div>
  );
}
