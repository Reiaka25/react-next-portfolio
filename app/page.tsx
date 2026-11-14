import Link from "next/link";
import { Container } from "@/components/Container";
import { PostCard } from "@/components/PostCard";
import { WorkCard } from "@/components/WorkCard";
import { profile } from "@/data/profile";
import { getPosts } from "@/lib/posts";
import { getWorks } from "@/lib/works";
import styles from "./page.module.css";

export default async function HomePage() {
  const works = (await getWorks()).slice(0, 2);
  const posts = (await getPosts()).slice(0, 3);

  return (
    <>
      <section className={styles.introductionSection}>
        <Container>
          <div className={styles.hero}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>WEB PORTFOLIO / {profile.name}</p>
              <h1>
                好奇心を、
                <br />
                かたちにする。
              </h1>
              <p className={styles.role}>{profile.role}</p>
              <p className={styles.introduction}>{profile.introduction}</p>
              <div className={styles.pageLinks}>
                <Link className={styles.primaryLink} href="/works">
                  作品を見る <span aria-hidden="true">↗</span>
                </Link>
                <Link className={styles.secondaryLink} href="/profile">
                  プロフィール
                </Link>
              </div>
              <p className={styles.heroNote}>DESIGN ・ DEVELOP ・ LEARN</p>
            </div>

            <div className={styles.heroArtwork}>
              <svg
                aria-hidden="true"
                className={styles.graphic}
                fill="none"
                viewBox="0 0 480 480"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect width="480" height="480" fill="#111111" />
                <circle cx="240" cy="240" r="174" stroke="#383838" />
                <circle cx="240" cy="240" r="132" stroke="#555555" />
                <circle cx="240" cy="240" r="89" stroke="#777777" />
                <path d="M240 48V432M48 240H432" stroke="#333333" />
                <path
                  d="M240 94L366 167V313L240 386L114 313V167L240 94Z"
                  stroke="#BEBEBE"
                  strokeWidth="1.5"
                />
                <path
                  d="M240 152L316 196V284L240 328L164 284V196L240 152Z"
                  fill="#F0F0F0"
                />
                <circle cx="240" cy="240" r="20" fill="#111111" />
                <circle cx="240" cy="66" r="5" fill="#F0F0F0" />
                <circle cx="414" cy="240" r="5" fill="#F0F0F0" />
                <circle cx="240" cy="414" r="5" fill="#F0F0F0" />
                <circle cx="66" cy="240" r="5" fill="#F0F0F0" />
              </svg>
              <span className={styles.artLabel}>SELECTED WORKS — 01</span>
            </div>
          </div>
        </Container>
      </section>

      <section className={styles.worksSection}>
        <Container>
          <header className={styles.sectionHeader}>
            <div>
              <p className={styles.sectionEyebrow}>01 / SELECTED WORKS</p>
              <h2>作品</h2>
            </div>
            <Link href="/works">
              すべての作品 <span aria-hidden="true">↗</span>
            </Link>
          </header>
          <div className={styles.contentList}>
            {works.map((work) => (
              <WorkCard key={work.id} work={work} headingLevel="h3" />
            ))}
          </div>
        </Container>
      </section>

      <section className={styles.postsSection}>
        <Container>
          <header className={styles.sectionHeader}>
            <div>
              <p className={styles.sectionEyebrow}>02 / JOURNAL</p>
              <h2>学びの記録</h2>
            </div>
            <Link href="/blog">
              すべての記事 <span aria-hidden="true">↗</span>
            </Link>
          </header>
          <div className={styles.contentList}>
            {posts.map((post) => (
              <PostCard key={post.id} post={post} headingLevel="h3" />
            ))}
          </div>
        </Container>
      </section>

      <section className={styles.aboutSection}>
        <Container className={styles.aboutInner}>
          <p className={styles.sectionEyebrow}>03 / ABOUT</p>
          <h2>これまでと、これから。</h2>
          <p>プロフィールと、学び続けるための目標を紹介しています。</p>
          <Link href="/profile">
            プロフィールを読む <span aria-hidden="true">↗</span>
          </Link>
        </Container>
      </section>
    </>
  );
}
