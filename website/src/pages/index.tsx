import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from './index.module.css';

type ModuleCardProps = {
  title: string;
  description: string;
  link: string;
};

function ModuleCard({ title, description, link }: ModuleCardProps) {
  return (
    <div className="col col--4 margin-bottom--lg">
      <div className="card">
        <div className="card__body">
          <Heading as="h3">{title}</Heading>
          <p>{description}</p>
        </div>
        <div className="card__footer">
          <Link className="button button--primary button--block" to={link}>
            Explore
          </Link>
        </div>
      </div>
    </div>
  );
}

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/book/introduction">
            Start Reading - 10min ⏱️
          </Link>
        </div>
      </div>
    </header>
  );
}

function ModuleCards() {
  const modules = [
    {
      title: 'Module 1: ROS 2 Fundamentals',
      description: 'Learn the fundamentals of Robot Operating System 2 for building robotic applications.',
      link: '/book/module-1',
    },
    {
      title: 'Module 2: Embodied Intelligence',
      description: 'Understanding how robots can perceive and interact with the physical world.',
      link: '/book/module-2',
    },
    {
      title: 'Module 3: Hardware Integration',
      description: 'Practical approaches to integrating sensors, actuators, and control systems.',
      link: '/book/module-3',
    },
  ];

  return (
    <section className={styles.modules}>
      <div className="container padding-vert--lg">
        <div className="row">
          <div className="col col--12">
            <Heading as="h2" className="text--center margin-bottom--lg">
              Book Modules
            </Heading>
          </div>
        </div>
        <div className="row">
          {modules.map((module, idx) => (
            <ModuleCard key={idx} title={module.title} description={module.description} link={module.link} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`Welcome to ${siteConfig.title}`}
      description="Physical AI & Humanoid Robotics - A comprehensive guide to building intelligent physical systems">
      <HomepageHeader />
      <main>
        <ModuleCards />
      </main>
    </Layout>
  );
}
