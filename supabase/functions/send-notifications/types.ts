import type { PushDb } from "../_shared/push.ts";

/**
 * A row returned by `claim_due_notifications()`, which returns `setof notifications_sent`
 * (service_role only; built in db-notifications): only rows this call newly claimed.
 * For a nudge, `about` is the Gap start as a timestamp string; for a review_reminder, the week start (date);
 * for a heads_up, "<block id>/<YYYY-MM-DD>".
 */
export interface ClaimedNotification {
  user_id: string;
  kind: "nudge" | "review_reminder" | "heads_up";
  about: string;
}

/** What a heads-up push says: the block and the user's lead time. Times are "HH:MM:SS". */
export interface HeadsUpInfo {
  text: string;
  starts: string;
  ends: string;
  minutes: number;
}

export interface NotifyDb extends PushDb {
  claim(): Promise<ClaimedNotification[]>;
  /** `settings.time_zone`, null while unknown. */
  getTimeZone(userId: string): Promise<string | null>;
  /** The plan block and lead time for a heads-up; null when the block is gone. */
  getHeadsUp(userId: string, blockId: string): Promise<HeadsUpInfo | null>;
  /** The login email from Auth. */
  getUserEmail(userId: string): Promise<string | null>;
}
