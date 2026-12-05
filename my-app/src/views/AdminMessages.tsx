"use client";

/** Every Contact page message; admins reply and open or close conversations. */
import { Inbox } from "@/components/site/Inbox";

export default function AdminMessages() {
  return <Inbox mode="admin" />;
}
