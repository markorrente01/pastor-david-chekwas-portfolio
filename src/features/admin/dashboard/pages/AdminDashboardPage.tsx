import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  FileText,
  Image,
  MessageSquare,
  Mic2,
  Plus,
  Quote,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";

type Stat = {
  label: string;
  value: string;
  note: string;
  icon: LucideIcon;
};

const stats: Stat[] = [
  { label: "Published content", value: "18", note: "Across your website", icon: FileText },
  { label: "Booking inquiries", value: "12", note: "All-time submissions", icon: MessageSquare },
  { label: "Needs attention", value: "03", note: "New inquiries to review", icon: CalendarDays },
  { label: "Media assets", value: "46", note: "Images and documents", icon: Image },
];

const inquiries = [
  { initials: "AO", name: "Amara Okeke", event: "Leadership Summit · Lagos", status: "New", date: "Today" },
  { initials: "JW", name: "James Williams", event: "Annual Strategy Forum", status: "Contacted", date: "Yesterday" },
  { initials: "NE", name: "Nneka Eze", event: "Executive Leadership Retreat", status: "New", date: "Dec 10" },
];

const activity = [
  { icon: FileText, title: "Homepage introduction updated", detail: "Website pages · 2 hours ago" },
  { icon: Mic2, title: "New speaking topic drafted", detail: "Speaking topics · Yesterday" },
  { icon: Image, title: "3 images added to the library", detail: "Media library · Dec 11" },
];

export function AdminDashboardPage() {
  return (
    <div className="admin-dashboard-page">
      <div className="admin-page-heading">
        <div>
          <p className="admin-eyebrow">MONDAY, DECEMBER 14, 2026</p>
          <h1>Good morning, David.</h1>
          <p>Here’s what’s happening across your website.</p>
        </div>
        <Link className="admin-primary-button" to="/admin/pages">
          <Plus size={15} /> Manage website
        </Link>
      </div>

      <section aria-label="Website overview" className="admin-overview-grid">
        {stats.map(({ label, value, note, icon: Icon }) => (
          <article className="admin-stat-card" key={label}>
            <div className="admin-stat-top">
              <span>{label}</span>
              <span className="admin-stat-icon"><Icon size={15} strokeWidth={1.8} /></span>
            </div>
            <strong className="admin-stat-value">{value}</strong>
            <span className="admin-stat-note">{note}</span>
          </article>
        ))}
      </section>

      <div className="admin-dashboard-grid">
        <section aria-labelledby="inquiries-heading" className="admin-panel">
          <div className="admin-panel-header">
            <div>
              <h2 id="inquiries-heading">Recent inquiries</h2>
              <p>The latest messages from your booking form.</p>
            </div>
            <Link className="admin-text-link" to="/admin/inquiries">View all <ArrowUpRight size={12} /></Link>
          </div>
          <div className="admin-inquiry-list">
            {inquiries.map((inquiry) => (
              <div className="admin-inquiry-row" key={inquiry.name}>
                <div className="admin-inquiry-avatar">{inquiry.initials}</div>
                <div className="admin-inquiry-copy">
                  <strong>{inquiry.name}</strong>
                  <span>{inquiry.event}</span>
                </div>
                <span className={`admin-status${inquiry.status === "New" ? " is-new" : ""}`}>{inquiry.status}</span>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="activity-heading" className="admin-panel">
          <div className="admin-panel-header">
            <div>
              <h2 id="activity-heading">Recent activity</h2>
              <p>A quick look at recent changes.</p>
            </div>
            <span className="admin-text-link">Activity</span>
          </div>
          <div className="admin-activity-list">
            {activity.map(({ icon: Icon, title, detail }) => (
              <div className="admin-activity-item" key={title}>
                <span className="admin-activity-marker"><Icon size={14} /></span>
                <div className="admin-activity-copy">
                  <strong>{title}</strong>
                  <span>{detail}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section aria-label="Quick actions" className="admin-quick-actions">
        <Link className="admin-quick-action" to="/admin/speaking-topics">
          <span className="admin-quick-action-icon"><Mic2 size={16} /></span>
          <span><strong>Speaking topics</strong><span>Manage your keynotes</span></span>
          <ArrowRight className="admin-quick-arrow" size={14} />
        </Link>
        <Link className="admin-quick-action" to="/admin/events">
          <span className="admin-quick-action-icon"><CalendarDays size={16} /></span>
          <span><strong>Manage events</strong><span>Update appearances</span></span>
          <ArrowRight className="admin-quick-arrow" size={14} />
        </Link>
        <Link className="admin-quick-action" to="/admin/testimonials">
          <span className="admin-quick-action-icon"><Quote size={16} /></span>
          <span><strong>Testimonials</strong><span>Manage social proof</span></span>
          <ArrowRight className="admin-quick-arrow" size={14} />
        </Link>
      </section>
    </div>
  );
}
