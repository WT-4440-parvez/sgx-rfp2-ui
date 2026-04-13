export const metadata = {
  title: 'Backtesting - List',
};

export default function BacktestingListPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-sgx-blue-500 mb-2">
          Backtesting Strategies
        </h1>
        <p className="text-sgx-darkGrey-500">
          View and manage all backtesting strategies
        </p>
      </div>

      {/* Table placeholder */}
      <div className="bg-white rounded-lg shadow-lg p-6 border border-sgx-blue-200">
        <table className="w-full">
          <thead className="border-b-2 border-sgx-blue-200">
            <tr>
              <th className="text-left py-3 px-4 font-semibold text-sgx-blue-500">Strategy Name</th>
              <th className="text-left py-3 px-4 font-semibold text-sgx-blue-500">Status</th>
              <th className="text-left py-3 px-4 font-semibold text-sgx-blue-500">Returns</th>
              <th className="text-left py-3 px-4 font-semibold text-sgx-blue-500">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-sgx-lightGrey-200 hover:bg-sgx-bg-grey">
              <td className="py-3 px-4">Sample Strategy 1</td>
              <td className="py-3 px-4">
                <span className="bg-sgx-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                  Active
                </span>
              </td>
              <td className="py-3 px-4 text-sgx-green-500 font-semibold">+12.5%</td>
              <td className="py-3 px-4">
                <button className="text-sgx-blue-500 hover:underline mr-4">Edit</button>
                <button className="text-sgx-red-500 hover:underline">Delete</button>
              </td>
            </tr>
            <tr className="border-b border-sgx-lightGrey-200 hover:bg-sgx-bg-grey">
              <td className="py-3 px-4">Sample Strategy 2</td>
              <td className="py-3 px-4">
                <span className="bg-sgx-yellow-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                  Paused
                </span>
              </td>
              <td className="py-3 px-4 text-sgx-red-500 font-semibold">-5.2%</td>
              <td className="py-3 px-4">
                <button className="text-sgx-blue-500 hover:underline mr-4">Edit</button>
                <button className="text-sgx-red-500 hover:underline">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
