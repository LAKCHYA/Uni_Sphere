import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { notFound } from "next/navigation";
import styles from "../clubs.module.css";
import { createBroadcast, toggleClubMembership } from "../actions";
import { formatDistanceToNow } from "date-fns";
import { Users, Megaphone } from "lucide-react";

export default async function ClubPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await getServerSession(authOptions);
  const { id } = await params;
  
  const club = await prisma.club.findUnique({
    where: { id },
    include: {
      owner: true,
      members: true,
      broadcasts: {
        orderBy: { createdAt: "desc" },
        include: {
          author: true
        }
      }
    }
  });

  if (!club) {
    notFound();
  }

  const isOwner = club.ownerId === session?.user?.id;
  const isMember = club.members.some(m => m.userId === session?.user?.id);

  return (
    <div className={styles.container}>
      <div className={styles.channelHeader}>
        <div className={styles.channelInfo}>
          <h1>{club.name}</h1>
          <p>{club.description}</p>
          <div style={{ marginTop: "1rem", display: "flex", gap: "1rem", fontSize: "0.9rem" }}>
            <span style={{ color: "var(--color-aqua)", fontWeight: 600 }}>
              <Users size={16} style={{ display: "inline", marginRight: "4px", verticalAlign: "text-bottom" }} />
              {club.members.length} Members
            </span>
            <span style={{ color: "var(--color-text-muted)" }}>
              Managed by {club.owner.name}
            </span>
          </div>
        </div>
        
        <div>
          {!isOwner && (
            <form action={async () => {
              "use server";
              await toggleClubMembership(club.id);
            }}>
              <button className={`btn ${isMember ? "" : "btn-primary"}`} style={isMember ? { backgroundColor: "var(--color-off-white)", color: "var(--color-text-main)" } : {}}>
                {isMember ? "Leave Club" : "Join Club"}
              </button>
            </form>
          )}
        </div>
      </div>

      <h2 style={{ fontSize: "1.5rem", color: "var(--color-deep-blue)", display: "flex", alignItems: "center", gap: "0.5rem" }}>
        <Megaphone size={24} color="var(--color-sunset-orange)" />
        Broadcast Channel
      </h2>

      {isOwner && (
        <div className={styles.broadcastInputCard}>
          <form action={async (formData) => {
            "use server";
            await createBroadcast(formData, club.id);
          }}>
            <textarea 
              name="content"
              className={styles.input} 
              style={{ minHeight: "80px", marginBottom: "1rem" }}
              placeholder="Post an announcement to your members..."
              required
            />
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <button type="submit" className="btn btn-primary">Broadcast</button>
            </div>
          </form>
        </div>
      )}

      <div className={styles.broadcastFeed}>
        {club.broadcasts.map(broadcast => (
          <div key={broadcast.id} className={styles.broadcastCard}>
            <div className={styles.broadcastHeader}>
              <div className={styles.broadcastAvatar}>
                {broadcast.author.name?.[0]?.toUpperCase() || "U"}
              </div>
              <div>
                <div className={styles.broadcastAuthor}>{broadcast.author.name} <span style={{ fontSize: "0.8rem", color: "var(--color-aqua)", fontWeight: "normal", marginLeft: "4px" }}>• Admin</span></div>
                <div className={styles.broadcastDate}>{formatDistanceToNow(broadcast.createdAt, { addSuffix: true })}</div>
              </div>
            </div>
            <div className={styles.broadcastContent}>
              {broadcast.content}
            </div>
          </div>
        ))}
        {club.broadcasts.length === 0 && (
          <p style={{ color: "var(--color-text-muted)", textAlign: "center", padding: "2rem" }}>
            No broadcasts yet.
          </p>
        )}
      </div>
    </div>
  );
}
