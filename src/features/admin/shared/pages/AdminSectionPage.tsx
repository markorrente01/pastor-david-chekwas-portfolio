import { ArrowLeft, Construction } from "lucide-react";
import { Link } from "react-router-dom";

type AdminSectionPageProps = {
  title: string;
  description: string;
};

export function AdminSectionPage({ title, description }: AdminSectionPageProps) {
  return (
    <div>
      <div className="admin-page-heading">
        <div>
          <p className="admin-eyebrow">ADMIN STUDIO / CONTENT</p>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
        <Link className="admin-primary-button" to="/admin/dashboard">
          <ArrowLeft size={14} /> Back to overview
        </Link>
      </div>
      <section className="admin-placeholder-card">
        <p>
          The {title.toLowerCase()} workspace is part of the admin structure. Its management tools will be built in its own feature step, keeping this foundation focused and easy to maintain.
        </p>
        <span className="admin-placeholder-note"><Construction size={13} /> UI foundation · Feature workspace coming next</span>
      </section>
    </div>
  );
}
