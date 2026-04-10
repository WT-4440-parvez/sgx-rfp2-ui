export default function Home() {
  return (
    <main className="min-h-screen bg-sgx-bg-grey">
      <div className="container mx-auto px-4 py-12">
        <div className="rounded-lg bg-sgx-white p-8 shadow-lg">
          <h1 className="mb-4 text-4xl font-bold text-sgx-blue-500">
            SGX RFP2 - Backtesting Application
          </h1>
          <p className="mb-6 text-lg text-sgx-darkGrey-500">
            Run and analyze historical trading strategies with comprehensive backtesting tools.
          </p>
          
          <div className="rounded-lg bg-sgx-bg-blue p-6">
            <h2 className="mb-4 text-2xl font-semibold text-sgx-blue-500">Backtesting Features</h2>
            <ul className="space-y-2 text-sgx-darkGrey-500">
              <li className="flex items-center">
                <span className="mr-3 text-sgx-green-500">✓</span>Historical data analysis
              </li>
              <li className="flex items-center">
                <span className="mr-3 text-sgx-green-500">✓</span>Strategy performance metrics
              </li>
              <li className="flex items-center">
                <span className="mr-3 text-sgx-green-500">✓</span>Risk assessment
              </li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
