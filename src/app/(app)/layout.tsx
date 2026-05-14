"use client";

import { useSession, signOut } from "next-auth/react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { useEffect } from "react";
import { Globe, Home, Calendar, User, Bell, LogOut, PlaySquare, Users } from "lucide-react";
import styles from "./layout.module.css";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/login");
    }
  }, [status, router]);

  if (status === "loading") {
    return <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>Loading...</div>;
  }

  if (!session) {
    return null;
  }

  const navItems = [
    { name: "Feed", href: "/feed", icon: Home },
    { name: "Reels", href: "/reels", icon: PlaySquare },
    { name: "Clubs", href: "/clubs", icon: Users },
    { name: "Events", href: "/events", icon: Calendar },
    { name: "Profile", href: `/profile/${session.user.id}`, icon: User },
    { name: "Notifications", href: "/notifications", icon: Bell },
  ];

  return (
    <div className={styles.appLayout}>
      <aside className={styles.sidebar}>
        <div className={styles.logo}>
          <Globe className={styles.logoIcon} size={28} />
          Uni Sphere
        </div>

        <nav className={styles.nav}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname.startsWith(item.href);
            return (
              <Link 
                key={item.name} 
                href={item.href} 
                className={`${styles.navItem} ${isActive ? styles.activeNavItem : ""}`}
              >
                <Icon size={20} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className={styles.userProfile} onClick={() => signOut()}>
          <div className={styles.avatar}>
            {session.user.name?.[0].toUpperCase() || "U"}
          </div>
          <div className={styles.userInfo}>
            <div className={styles.userName}>{session.user.name}</div>
            <div className={styles.userEmail}>{session.user.email}</div>
          </div>
          <LogOut size={16} color="var(--color-text-muted)" />
        </div>
      </aside>

      <main className={styles.main}>
        {children}
      </main>
    </div>
  );
}
