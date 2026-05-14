import { prisma } from "@/lib/prisma";
import Link from "next/link";
import styles from "./clubs.module.css";
import { Users } from "lucide-react";

export default async function ClubsDirectoryPage() {
  const clubs = await prisma.club.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      _count: {
        select: { members: true }
      }
    }
  });

  return (
    <div className={styles.container}>
      <div className={styles.headerContainer}>
        <h1 className={styles.header}>Campus Clubs</h1>
        <Link href="/clubs/register" className="btn btn-primary">
          Register a Club
        </Link>
      </div>

      <div className={styles.clubsGrid}>
        {clubs.map(club => (
          <Link href={`/clubs/${club.id}`} key={club.id} className={styles.clubCard}>
            <div className={styles.clubCover}></div>
            <div className={styles.clubContent}>
              <h3 className={styles.clubName}>{club.name}</h3>
              <p className={styles.clubDescription}>{club.description}</p>
              <div className={styles.memberCount}>
                <Users size={14} style={{ display: "inline", marginRight: "4px" }} />
                {club._count.members} Members
              </div>
            </div>
          </Link>
        ))}
        {clubs.length === 0 && (
          <p style={{ color: "var(--color-text-muted)", gridColumn: "1 / -1" }}>
            No clubs registered yet. Be the first to create one!
          </p>
        )}
      </div>
    </div>
  );
}
