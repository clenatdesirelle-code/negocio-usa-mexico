import Head from "next/head";
import GlobalNetwork from "../../../components/GlobalNetwork";

export default function Page() {
  return (
    <>
      <Head>
        <title>Our Global Network | THE CORRIDOR BUILDER</title>
        <meta name="description" content="Connecting businesses, expertise and opportunities across borders." />
      </Head>
      <main>
        <GlobalNetwork english />
      </main>
    </>
  );
}
