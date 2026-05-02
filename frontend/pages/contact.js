import Head from 'next/head';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Contact() {
  return (
    <>
      <Head>
        <title>Contact - AI BrainScan</title>
      </Head>
      <div className="particles-bg min-h-screen">
        <Navbar />
        <Footer />
      </div>
    </>
  );
}

