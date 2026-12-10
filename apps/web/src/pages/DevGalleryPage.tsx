import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/DevGalleryPage.css";
import Avatar from "../components/Avatar";
import Icon from "../components/Icon";
import PlusBadge from "../components/PlusBadge";
import RichText from "../components/RichText";
import EmptyState from "../components/EmptyState";
import { Sk, PostSkeleton, PostListSkeleton } from "../components/Skeleton";
import ThemeSettings from "../components/ThemeSettings";
import AccentSettings from "../components/AccentSettings";
import TextSizeSettings from "../components/TextSizeSettings";
import { BrandMark } from "../components/BrandMark";
import RelativeTime from "../components/RelativeTime";

export default function DevGalleryPage() {
  const [direction, setDirection] = useState<"ltr" | "rtl">("ltr");

  return (
    <main className="dev-gallery">
      <h1 className="page-title">Component gallery</h1>
      <p className="muted">A development-only showcase of Commune's shared UI components.</p>

      <section className="card">
        <h2>Appearance settings</h2>
        <ThemeSettings />
        <AccentSettings />
        <TextSizeSettings />
      </section>

      <section className="card">
        <h2>Direction preview</h2>
        <button
          className="btn btn-outline"
          type="button"
          onClick={() => setDirection(direction === "ltr" ? "rtl" : "ltr")}
        >
          Switch to {direction === "ltr" ? "RTL" : "LTR"}
        </button>
        <div dir={direction} className="card">
          <h3>Direction demonstration</h3>
          <p>
            Commune supports readable content in different directions. This text demonstrates how
            alignment changes between LTR and RTL.
          </p>
        </div>
      </section>

      <section className="card">
        <h2>Brand identity</h2>
        <BrandMark size={48} />
        <p className="muted">Commune brand mark.</p>
      </section>

      <section className="card">
        <h2>Identity and icons</h2>
        <div className="row">
          <Avatar username="alice" size={48} />
          <Avatar username="commune" size={64} />
          <PlusBadge plus={true} />
          <Icon name="heart" size={24} />
          <Icon name="bookmark" size={24} />
          <Icon name="compass" size={24} />
        </div>
      </section>

      <section className="card">
        <h2>Rich text</h2>
        <RichText text="Welcome to **Commune**! Share ideas, connect with people, and build communities." />
      </section>

      <section className="card">
        <h2>Long content</h2>
        <p>
          This is an intentionally long piece of content to demonstrate how Commune handles
          paragraphs, text wrapping, and responsive layouts. A community platform should remain
          readable when posts contain detailed explanations, longer discussions, links, and other
          content. The layout should adapt to different screen sizes without causing horizontal
          scrolling or hiding important information.
        </p>
      </section>

      <section className="card">
        <h2>Relative time</h2>
        <p>
          Example post published{" "}
          <RelativeTime value={new Date(Date.now() - 5 * 60 * 1000).toISOString()} suffix=" ago" />
        </p>
      </section>

      <section className="card">
        <h2>Loading states</h2>
        <PostSkeleton />
        <PostListSkeleton />
        <Sk w="70%" h={12} />
        <Sk w={48} h={48} circle />
      </section>

      <section className="card">
        <h2>Error state</h2>
        <div role="alert">Unable to load content. Please try again.</div>
      </section>

      <section className="card">
        <h2>Empty state</h2>
        <EmptyState
          icon="compass"
          title="Nothing to explore yet"
          description="When new communities become available, they will appear here."
          action={
            <Link className="btn" to="/explore">
              Explore communities
            </Link>
          }
        />
      </section>
    </main>
  );
}
