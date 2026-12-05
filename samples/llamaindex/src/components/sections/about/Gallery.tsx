import { Section } from "@/components/ui";
import { asset } from "@/lib/assets";
import styles from "./Gallery.module.css";

export function Gallery() {
  return (
    <Section className="Gallery">
      <div className={styles.GalleryGrid}>
        <img
          className={`Image ${styles.GalleryImage}`}
          src={asset("2cd0059eb68c1cc27c3f9310acba3aeb9d30ca04-1832x1200.jpg")}
          width={1832}
          height={1200}
          alt="The team in Lisbon"
          loading="lazy"
        />
        <img
          className={`Image ${styles.GalleryImage}`}
          src={asset("723068e8da3d533f5e22747c9d27546d51cc2d22-1920x2400.png")}
          width={1920}
          height={2400}
          alt="The team at dinner"
          loading="lazy"
        />
      </div>
    </Section>
  );
}
