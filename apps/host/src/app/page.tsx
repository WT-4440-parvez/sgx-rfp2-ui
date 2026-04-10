export default function Home() {
  return (
    <main className="min-h-screen bg-sgx-bg-grey">
      <div className="container mx-auto px-4 py-12">
        <div className="rounded-lg bg-sgx-white p-8 shadow-lg">
          <h1 className="mb-4 text-4xl font-bold text-sgx-blue-500">
            SGX RFP2 - Host Application
          </h1>
          <p className="mb-6 text-lg text-sgx-darkGrey-500">
            Welcome to the host application. This is the main entry point for SGX RFP2.
          </p>
          
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-lg bg-sgx-bg-blue p-6">
              <h2 className="mb-2 text-xl font-semibold text-sgx-blue-500">Backtesting</h2>
              <p className="text-sgx-darkGrey-500">Access the backtesting module</p>
            </div>
            
            <div className="rounded-lg bg-sgx-bg-green p-6">
              <h2 className="mb-2 text-xl font-semibold text-sgx-green-500">Rebalancing</h2>
              <p className="text-sgx-darkGrey-500">Access the rebalancing module</p>
            </div>
            
            <div className="rounded-lg bg-sgx-bg-lightBlue p-6">
              <h2 className="mb-2 text-xl font-semibold text-sgx-lightBlue-500">Index Onboarding</h2>
              <p className="text-sgx-darkGrey-500">Access the index onboarding module</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
