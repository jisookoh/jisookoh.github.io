import Link from 'next/link';

export default function RootPage() {
  return (
    <html lang="ko">
      <head>
        <meta httpEquiv="refresh" content="0;url=/ko" />
        <title>Limpy</title>
      </head>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html: "window.location.replace('/ko' + window.location.search + window.location.hash);",
          }}
        />
        <p>
          <Link href="/ko">Limpy로 이동</Link>
        </p>
      </body>
    </html>
  );
}
