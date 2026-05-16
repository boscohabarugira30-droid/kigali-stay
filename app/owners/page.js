import Layout from '@/components/Layout';

export default function Owners() {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto py-20 px-6 text-center">
        <h1 className="text-4xl font-bold mb-6">List Your Property</h1>
        <p className="text-slate-600 text-lg mb-8">Join KigaliStay and start earning from your apartment.</p>
        <button className="bg-emerald-600 text-white px-8 py-3 rounded-xl font-bold">Get Started</button>
      </div>
    </Layout>
  );
}