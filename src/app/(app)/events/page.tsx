import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import styles from "./events.module.css";
import { createEvent, toggleRsvp } from "./actions";
import { Calendar, MapPin, Clock } from "lucide-react";
import { format } from "date-fns";

export default async function EventsPage() {
  const session = await getServerSession(authOptions);
  
  const events = await prisma.event.findMany({
    where: {
      date: {
        gte: new Date(), // upcoming events
      }
    },
    orderBy: { date: "asc" },
    include: {
      creator: true,
      rsvps: true,
    }
  });

  return (
    <div className={styles.container}>
      <div className={styles.headerContainer}>
        <h1 className={styles.header}>Campus Events</h1>
      </div>
      
      <div className={styles.createEventCard}>
        <h2 style={{ marginBottom: "1rem", color: "var(--color-deep-blue)" }}>Host an Event</h2>
        <form action={createEvent}>
          <div style={{ display: "flex", gap: "1rem" }}>
            <div className={styles.formGroup} style={{ flex: 1 }}>
              <label className={styles.label}>Event Title</label>
              <input name="title" className={styles.input} required placeholder="e.g. Tech Talk: AI in 2026" />
            </div>
            <div className={styles.formGroup} style={{ flex: 1 }}>
              <label className={styles.label}>Location</label>
              <input name="location" className={styles.input} required placeholder="e.g. Block 14, Room 201" />
            </div>
          </div>
          
          <div className={styles.formGroup}>
            <label className={styles.label}>Date & Time</label>
            <input type="datetime-local" name="date" className={styles.input} required />
          </div>
          
          <div className={styles.formGroup}>
            <label className={styles.label}>Description</label>
            <textarea name="description" className={styles.input} required rows={3} placeholder="What is this event about?" />
          </div>
          
          <div className={styles.formActions}>
            <button type="submit" className="btn btn-primary">Create Event</button>
          </div>
        </form>
      </div>

      <h2 style={{ fontSize: "1.5rem", color: "var(--color-deep-blue)" }}>Upcoming Events</h2>
      
      <div className={styles.eventsGrid}>
        {events.map(event => {
          const myRsvp = event.rsvps.find(r => r.userId === session?.user?.id);
          const isGoing = myRsvp?.status === "GOING";
          
          return (
            <div key={event.id} className={styles.eventCard}>
              <div className={styles.eventImagePlaceholder}>
                <div className={styles.eventDateBadge}>
                  <div style={{ fontSize: "1.2rem", color: "var(--color-sunset-orange)" }}>
                    {format(event.date, "d")}
                  </div>
                  <div style={{ textTransform: "uppercase" }}>
                    {format(event.date, "MMM")}
                  </div>
                </div>
              </div>
              
              <div className={styles.eventContent}>
                <h3 className={styles.eventTitle}>{event.title}</h3>
                
                <div className={styles.eventMeta}>
                  <div className={styles.eventMetaItem}>
                    <Clock size={16} />
                    {format(event.date, "h:mm a")}
                  </div>
                  <div className={styles.eventMetaItem}>
                    <MapPin size={16} />
                    {event.location}
                  </div>
                </div>
                
                <p className={styles.eventDescription}>{event.description}</p>
                
                <div className={styles.eventActions}>
                  <form action={async () => {
                    "use server";
                    await toggleRsvp(event.id, "GOING");
                  }} style={{ flex: 1 }}>
                    <button className={`${styles.rsvpBtn} ${isGoing ? styles.rsvpGoing : ""}`}>
                      {isGoing ? "Going" : "Join"}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          );
        })}
        {events.length === 0 && (
          <p style={{ color: "var(--color-text-muted)" }}>No upcoming events yet. Be the first to host one!</p>
        )}
      </div>
    </div>
  );
}
