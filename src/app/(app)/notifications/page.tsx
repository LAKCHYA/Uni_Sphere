import { Heart, MessageSquare, Calendar } from "lucide-react";
import styles from "./notifications.module.css";

// This is a UI-only page for Phase 1 as requested in PRD
const mockNotifications = [
  {
    id: 1,
    type: "LIKE",
    user: "Alex Chen",
    action: "liked your post",
    time: "2 hours ago",
    unread: true,
  },
  {
    id: 2,
    type: "COMMENT",
    user: "Sarah Johnson",
    action: "commented on your post",
    time: "5 hours ago",
    unread: true,
  },
  {
    id: 3,
    type: "EVENT",
    user: "Tech Club",
    action: "invited you to 'Hackathon 2026'",
    time: "1 day ago",
    unread: false,
  },
  {
    id: 4,
    type: "LIKE",
    user: "Mike Davis",
    action: "liked your post",
    time: "2 days ago",
    unread: false,
  }
];

export default function NotificationsPage() {
  return (
    <div className={styles.container}>
      <h1 className={styles.header}>Notifications</h1>
      
      <div className={styles.notificationsList}>
        {mockNotifications.map(notification => {
          let Icon;
          let iconClass;
          
          if (notification.type === "LIKE") {
            Icon = Heart;
            iconClass = styles.iconLike;
          } else if (notification.type === "COMMENT") {
            Icon = MessageSquare;
            iconClass = styles.iconComment;
          } else {
            Icon = Calendar;
            iconClass = styles.iconEvent;
          }
          
          return (
            <div 
              key={notification.id} 
              className={`${styles.notificationCard} ${notification.unread ? styles.unread : ""}`}
            >
              <div className={`${styles.iconContainer} ${iconClass}`}>
                <Icon size={20} />
              </div>
              
              <div className={styles.content}>
                <p className={styles.text}>
                  <strong>{notification.user}</strong> {notification.action}
                </p>
                <p className={styles.time}>{notification.time}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
