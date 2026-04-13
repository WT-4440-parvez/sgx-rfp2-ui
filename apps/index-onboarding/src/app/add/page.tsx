export const metadata = {
  title: 'Index Onboarding - Add New',
};

export default function IndexOnboardingAddPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-sgx-lightBlue-500 mb-2">
          Onboard New Index
        </h1>
        <p className="text-sgx-darkGrey-500">
          Define and onboard a new index to the platform
        </p>
      </div>

      {/* Form */}
      <div className="bg-white rounded-lg shadow-lg p-6 border border-sgx-lightBlue-200 max-w-2xl">
        <form className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-sgx-darkGrey-500 mb-2">
              Index Name
            </label>
            <input
              type="text"
              placeholder="Enter index name"
              className="w-full px-4 py-2 border border-sgx-lightGrey-500 rounded-lg focus:outline-none focus:border-sgx-lightBlue-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-sgx-darkGrey-500 mb-2">
                Ticker Symbol
              </label>
              <input
                type="text"
                placeholder="e.g., GTI"
                className="w-full px-4 py-2 border border-sgx-lightGrey-500 rounded-lg focus:outline-none focus:border-sgx-lightBlue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-sgx-darkGrey-500 mb-2">
                Index Type
              </label>
              <select className="w-full px-4 py-2 border border-sgx-lightGrey-500 rounded-lg focus:outline-none focus:border-sgx-lightBlue-500">
                <option>Equity</option>
                <option>Fixed Income</option>
                <option>Commodity</option>
                <option>Hybrid</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-sgx-darkGrey-500 mb-2">
              Index Methodology
            </label>
            <textarea
              placeholder="Describe the index methodology and composition"
              rows={4}
              className="w-full px-4 py-2 border border-sgx-lightGrey-500 rounded-lg focus:outline-none focus:border-sgx-lightBlue-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-sgx-darkGrey-500 mb-2">
                Base Date
              </label>
              <input
                type="date"
                className="w-full px-4 py-2 border border-sgx-lightGrey-500 rounded-lg focus:outline-none focus:border-sgx-lightBlue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-sgx-darkGrey-500 mb-2">
                Base Value
              </label>
              <input
                type="number"
                placeholder="1000"
                className="w-full px-4 py-2 border border-sgx-lightGrey-500 rounded-lg focus:outline-none focus:border-sgx-lightBlue-500"
              />
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              className="bg-sgx-lightBlue-500 text-white px-6 py-2 rounded-lg hover:bg-opacity-90 transition font-semibold"
            >
              Onboard Index
            </button>
            <button
              type="button"
              className="bg-sgx-lightGrey-500 text-sgx-darkGrey-500 px-6 py-2 rounded-lg hover:bg-opacity-80 transition font-semibold"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
