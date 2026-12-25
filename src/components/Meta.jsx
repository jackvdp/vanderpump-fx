import Head from "next/head";

export default function Meta({ title, description }) {
  const full = title ? `${title} | Vanderpump FX` : "Vanderpump FX | Currency exchange, payments and accounts";
  return (
    <Head>
      <title>{full}</title>
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta key="description" name="description" content={description} />
      <meta key="og:title" property="og:title" content={full} />
      <meta key="og:description" property="og:description" content={description} />
      <meta key="og:type" property="og:type" content="website" />
    </Head>
  );
}
