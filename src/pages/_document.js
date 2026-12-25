import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en-GB">
      <Head>
        <link rel="icon" href="/favicon.png" />
        <meta name="theme-color" content="#ffffff" />
        <noscript>
          <style>{`[data-reveal],[data-scroll],.art *{opacity:1!important;transform:none!important}[data-cover]{display:none}.rate-scroll{height:auto!important}.rate-line{stroke-dasharray:none!important}.words.is-waiting .word>span{transform:none!important}`}</style>
        </noscript>
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
