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
              <p className={styles.eyebrow}>SEA PORTFOLIO / {profile.name}</p>
              <h1>
                海のように、
                <br />
                広い可能性へ。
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
              <p className={styles.heroNote}>EXPLORE ・ CREATE ・ GROW</p>
            </div>

            <div className={styles.heroArtwork}>
              <svg
                aria-hidden="true"
                className={styles.graphic}
                fill="none"
                viewBox="0 0 480 480"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect width="480" height="480" fill="#092738" />
                <circle cx="342" cy="112" r="48" fill="#D8EEEE" opacity="0.9" />
                <path d="M0 300C72 250 128 350 208 300C288 250 350 344 480 278V480H0V300Z" fill="#0B6474" />
                <path d="M0 340C86 292 154 386 238 336C322 286 390 374 480 318V480H0V340Z" fill="#168395" />
                <path d="M0 382C92 336 168 420 258 372C344 326 404 408 480 366V480H0V382Z" fill="#4BA7AB" />
                <path d="M0 296C72 246 128 346 208 296C288 246 350 340 480 274" stroke="#D5EEEE" strokeWidth="4" opacity="0.92" />
                <path d="M0 340C86 292 154 382 238 332C322 282 390 370 480 314" stroke="#A6D6D5" strokeWidth="3" opacity="0.72" />
                <path d="M116 194C116 194 156 164 196 194C236 224 276 194 316 164" stroke="#85C9CA" strokeWidth="6" strokeLinecap="round" />
                <path d="M160 140C170 128 180 128 190 140M242 118C252 106 262 106 272 118" stroke="#D5EEEE" strokeWidth="3" strokeLinecap="round" />
                <circle cx="132" cy="246" r="7" fill="#D5EEEE" />
                <circle cx="156" cy="226" r="4" fill="#D5EEEE" />
                <circle cx="180" cy="252" r="5" fill="#D5EEEE" />
              </svg>
              <span className={styles.artLabel}>OCEAN OF POSSIBILITIES — 01</span>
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
