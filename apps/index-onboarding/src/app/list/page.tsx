export const metadata = {
  title: 'Index Onboarding - List',
};

export default function IndexOnboardingListPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-sgx-lightBlue-500 mb-2">
          Index Definitions
        </h1>
        <p className="text-sgx-darkGrey-500">
          Manage and onboard new index definitions
        </p>
      </div>

      {/* Table placeholder */}
      <div className="bg-white rounded-lg shadow-lg p-6 border border-sgx-lightBlue-200">
        <table className="w-full">
          <thead className="border-b-2 border-sgx-lightBlue-200">
            <tr>
              <th className="text-left py-3 px-4 font-semibold text-sgx-lightBlue-500">Index Name</th>
              <th className="text-left py-3 px-4 font-semibold text-sgx-lightBlue-500">Ticker</th>
              <th className="text-left py-3 px-4 font-semibold text-sgx-lightBlue-500">Status</th>
              <th className="text-left py-3 px-4 font-semibold text-sgx-lightBlue-500">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-sgx-lightGrey-200 hover:bg-sgx-bg-grey">
              <td className="py-3 px-4">Global Tech Index</td>
              <td className="py-3 px-4">GTI</td>
              <td className="py-3 px-4">
                <span className="bg-sgx-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                  Active
                </span>
              </td>
              <td className="py-3 px-4">
                <button className="text-sgx-blue-500 hover:underline mr-4">Edit</button>
                <button className="text-sgx-red-500 hover:underline">Deactivate</button>
              </td>
            </tr>
            <tr className="border-b border-sgx-lightGrey-200 hover:bg-sgx-bg-grey">
              <td className="py-3 px-4">Emerging Markets Index</td>
              <td className="py-3 px-4">EMI</td>
              <td className="py-3 px-4">
                <span className="bg-sgx-lightBlue-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                  Draft
                </span>
              </td>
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
