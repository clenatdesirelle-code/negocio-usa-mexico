import Head from "next/head";
import GlobalNetwork from "../../../components/GlobalNetwork";

export default function Page() {
  return (
    <>
      <Head>
        <title>Nuestra red global | THE CORRIDOR BUILDER</title>
        <meta name="description" content="Conectamos empresas, experiencia y oportunidades internacionales." />
      </Head>
      <main>
        <GlobalNetwork />
      </main>
    </>
  );
}
