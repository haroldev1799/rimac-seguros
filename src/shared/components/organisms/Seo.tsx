import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';

const defaultMeta = {
  title: 'Rimac Seguros',
  siteName: 'Rimac Seguros',
  description: 'An application for funds developed by Rimac',
  url: 'https://rimac-seguros.com',
  type: 'website',
  robots: 'follow, index',
  image: 'https://rimac-seguros/og-image.jpg',
};

export type SeoProps = Partial<typeof defaultMeta> & {
  templateTitle?: string;
  date?: string;
};

export default function Seo({ templateTitle, ...props }: SeoProps) {
  const { pathname } = useLocation();
  const meta = { ...defaultMeta, ...props };
  meta.title = templateTitle
    ? `${templateTitle} | ${meta.siteName}`
    : meta.title;

  const canonical = `${meta.url}${pathname}`;

  return (
    <Helmet>
      <title>{meta.title}</title>
      <meta name='robots' content={meta.robots} />
      <meta name='description' content={meta.description} />

      {/* Canonical & OpenGraph */}
      <link rel='canonical' href={canonical} />
      <meta property='og:url' content={canonical} />
      <meta property='og:type' content={meta.type} />
      <meta property='og:site_name' content={meta.siteName} />
      <meta property='og:title' content={meta.title} />
      <meta property='og:description' content={meta.description} />
      <meta property='og:image' content={meta.image} />

      {/* Twitter Card */}
      <meta name='twitter:card' content='summary_large_image' />
      {meta.date && (
        <>
          <meta property='article:published_time' content={meta.date} />
          <meta name='publish_date' content={meta.date} />
        </>
      )}
    </Helmet>
  );
}