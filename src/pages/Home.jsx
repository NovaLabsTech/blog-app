import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="container page welcome">
      <section className="welcome__hero">
        <p className="welcome__greeting">Welcome</p>
        <h1 className="welcome__title">
          Hi, I&apos;m Chris.
          <br />
          This is my blog.
        </h1>
        <p className="welcome__lead">
          I write about the things that make up my days — cooking something new,
          building side projects, figuring out life as I go, and whatever else
          catches my attention along the way.
        </p>
      </section>

      <section className="welcome__about">
        <p>
          chrisblog doesn&apos;t stick to one lane. You&apos;ll find code and
          recipes here, travel notes and quiet reflections, habits I&apos;m
          trying and ideas I don&apos;t want to forget. It&apos;s all the same
          notebook — just pages for different parts of life.
        </p>
      </section>

      <div className="welcome__actions">
        <Link to="/blog" className="welcome__cta">
          Read the blog
        </Link>
        <span className="welcome__hint">code, cooking, life, and more</span>
      </div>
    </div>
  );
}
