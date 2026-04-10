export default function Home() {
  return (
    <main className="min-h-screen bg-sgx-bg-grey">
      <div className="container mx-auto px-4 py-12">
        <div className="rounded-lg bg-sgx-white p-8 shadow-lg">
          <h1 className="mb-4 text-4xl font-bold text-sgx-lightBlue-500">
            SGX RFP2 - Index Onboarding Application
          </h1>
          <p className="mb-6 text-lg text-sgx-darkGrey-500">
            Seamlessly onboard new indices and manage index definitions.
          </p>
          
          <div className="rounded-lg bg-sgx-bg-lightBlue p-6">
            <h2 className="mb-4 text-2xl font-semibold text-sgx-lightBlue-500">Onboarding Features</h2>
            <ul className="space-y-2 text-sgx-darkGrey-500">
              <li className="flex items-center">
                <span className="mr-3 text-sgx-purple-500">✓</span>Index registration
              </li>
              <li className="flex items-center">
                <span className="mr-3 text-sgx-purple-500">✓</span>Configuration management
              </li>
              <li className="flex items-center">
                <span className="mr-3 text-sgx-purple-500">✓</span>Validation tools
              </li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
