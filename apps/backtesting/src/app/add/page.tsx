export const metadata = {
  title: 'Backtesting - Add New',
};

export default function BacktestingAddPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-sgx-blue-500 mb-2">
          Create New Strategy
        </h1>
        <p className="text-sgx-darkGrey-500">
          Add a new backtesting strategy to analyze historical performance
        </p>
      </div>

      {/* Form */}
      <div className="bg-white rounded-lg shadow-lg p-6 border border-sgx-blue-200 max-w-2xl">
        <form className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-sgx-darkGrey-500 mb-2">
              Strategy Name
            </label>
            <input
              type="text"
              placeholder="Enter strategy name"
              className="w-full px-4 py-2 border border-sgx-lightGrey-500 rounded-lg focus:outline-none focus:border-sgx-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-sgx-darkGrey-500 mb-2">
              Description
            </label>
            <textarea
              placeholder="Describe your strategy"
              rows={4}
              className="w-full px-4 py-2 border border-sgx-lightGrey-500 rounded-lg focus:outline-none focus:border-sgx-blue-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-sgx-darkGrey-500 mb-2">
                Start Date
              </label>
              <input
                type="date"
                className="w-full px-4 py-2 border border-sgx-lightGrey-500 rounded-lg focus:outline-none focus:border-sgx-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-sgx-darkGrey-500 mb-2">
                End Date
              </label>
              <input
                type="date"
                className="w-full px-4 py-2 border border-sgx-lightGrey-500 rounded-lg focus:outline-none focus:border-sgx-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-sgx-darkGrey-500 mb-2">
              Initial Capital
            </label>
            <input
              type="number"
              placeholder="Enter initial capital"
              className="w-full px-4 py-2 border border-sgx-lightGrey-500 rounded-lg focus:outline-none focus:border-sgx-blue-500"
            />
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              className="bg-sgx-blue-500 text-white px-6 py-2 rounded-lg hover:bg-opacity-90 transition font-semibold"
            >
              Create Strategy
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
