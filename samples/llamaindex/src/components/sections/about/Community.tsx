import { Button, Section, Text } from "@/components/ui";
import { CommunityDiscord, CommunityGithub } from "@/components/svg";
import { EXTERNAL } from "@/lib/assets";
import styles from "./Community.module.css";

export function Community() {
  return (
    <Section className="Community">
      <div className={styles.CommunityGrid}>
        <div className={styles.CommunityGitHub}>
          <CommunityGithub />
          <Button href={EXTERNAL.github} variant="secondary">
            Github
          </Button>
        </div>
        <Text variant="heading" size={3} className={styles.CommunityText}>
          One of the largest developer communities in GenAI.
        </Text>
        <div className={styles.CommunityDiscord}>
          <CommunityDiscord />
          <Button href={EXTERNAL.discord} variant="secondary">
            Discord
          </Button>
        </div>
      </div>
    </Section>
  );
}
