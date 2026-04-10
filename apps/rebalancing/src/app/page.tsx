export default function Home() {
  return (
    <main className="min-h-screen bg-sgx-bg-grey">
      <div className="container mx-auto px-4 py-12">
        <div className="rounded-lg bg-sgx-white p-8 shadow-lg">
          <h1 className="mb-4 text-4xl font-bold text-sgx-green-500">
            SGX RFP2 - Rebalancing Application
          </h1>
          <p className="mb-6 text-lg text-sgx-darkGrey-500">
            Manage portfolio rebalancing and optimization strategies.
          </p>
          
          <div className="rounded-lg bg-sgx-bg-green p-6">
            <h2 className="mb-4 text-2xl font-semibold text-sgx-green-500">Rebalancing Features</h2>
            <ul className="space-y-2 text-sgx-darkGrey-500">
              <li className="flex items-center">
                <span className="mr-3 text-sgx-blue-500">✓</span>Automated rebalancing
              </li>
              <li className="flex items-center">
                <span className="mr-3 text-sgx-blue-500">✓</span>Portfolio optimization
              </li>
              <li className="flex items-center">
                <span className="mr-3 text-sgx-blue-500">✓</span>Real-time monitoring
              </li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
