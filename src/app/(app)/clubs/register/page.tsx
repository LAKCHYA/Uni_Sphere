import { registerClub } from "../actions";
import styles from "../clubs.module.css";
import Link from "next/link";

export default function RegisterClubPage() {
  return (
    <div className={styles.container} style={{ maxWidth: "600px" }}>
      <div className={styles.headerContainer}>
        <h1 className={styles.header}>Register a Club</h1>
      </div>
      
      <div className={styles.formCard}>
        <form action={registerClub}>
          <div className={styles.formGroup}>
            <label className={styles.label}>Club Name</label>
            <input 
              name="name" 
              className={styles.input} 
              placeholder="e.g. GDSC LPU" 
              required 
            />
          </div>
          
          <div className={styles.formGroup}>
            <label className={styles.label}>Description</label>
            <textarea 
              name="description" 
              className={styles.input} 
              rows={4} 
              placeholder="What is your club about?" 
              required 
            />
          </div>
          
          <div className={styles.formActions}>
            <Link href="/clubs" className="btn" style={{ backgroundColor: "var(--color-off-white)", color: "var(--color-text-main)" }}>
              Cancel
            </Link>
            <button type="submit" className="btn btn-primary">Create Club</button>
          </div>
        </form>
      </div>
    </div>
  );
}
