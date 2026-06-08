import { PortableText } from '@portabletext/react';

const portableTextComponents = {
  block: {
    h2: ({ children }) => <h2>{children}</h2>,
  },
  marks: {
    code: ({ children }) => <code>{children}</code>,
  },
};

export default function PostContent({ body, content }) {
  if (body) {
    return (
      <div className="post__content">
        <PortableText value={body} components={portableTextComponents} />
      </div>
    );
  }

  if (content) {
    return (
      <div
        className="post__content"
        dangerouslySetInnerHTML={{ __html: content }}
      />
    );
  }

  return null;
}
