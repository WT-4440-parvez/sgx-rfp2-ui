export const metadata = {
  title: 'Rebalancing - Add New',
};

export default function RebalancingAddPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-sgx-green-500 mb-2">
          Create New Rebalancing Operation
        </h1>
        <p className="text-sgx-darkGrey-500">
          Set up a new portfolio rebalancing operation
        </p>
      </div>

      {/* Form */}
      <div className="bg-white rounded-lg shadow-lg p-6 border border-sgx-green-200 max-w-2xl">
        <form className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-sgx-darkGrey-500 mb-2">
              Portfolio Name
            </label>
            <input
              type="text"
              placeholder="Enter portfolio name"
              className="w-full px-4 py-2 border border-sgx-lightGrey-500 rounded-lg focus:outline-none focus:border-sgx-green-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-sgx-darkGrey-500 mb-2">
              Target Allocation
            </label>
            <textarea
              placeholder="Define your target allocation (%)"
              rows={4}
              className="w-full px-4 py-2 border border-sgx-lightGrey-500 rounded-lg focus:outline-none focus:border-sgx-green-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-sgx-darkGrey-500 mb-2">
                Rebalance Date
              </label>
              <input
                type="date"
                className="w-full px-4 py-2 border border-sgx-lightGrey-500 rounded-lg focus:outline-none focus:border-sgx-green-500"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-sgx-darkGrey-500 mb-2">
                Frequency
              </label>
              <select className="w-full px-4 py-2 border border-sgx-lightGrey-500 rounded-lg focus:outline-none focus:border-sgx-green-500">
                <option>Monthly</option>
                <option>Quarterly</option>
                <option>Annually</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-sgx-darkGrey-500 mb-2">
              Rebalancing Strategy
            </label>
            <select className="w-full px-4 py-2 border border-sgx-lightGrey-500 rounded-lg focus:outline-none focus:border-sgx-green-500">
              <option>Threshold-based</option>
              <option>Time-based</option>
              <option>Hybrid</option>
            </select>
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              className="bg-sgx-green-500 text-white px-6 py-2 rounded-lg hover:bg-opacity-90 transition font-semibold"
            >
              Create Operation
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
