"use client";

interface VendorListProps {
  vendors: any[];
}

export default function VendorList({ vendors }: VendorListProps) {
  if (vendors.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-12 text-center">
        <div className="text-gray-400 mb-4">
          <svg
            className="mx-auto h-16 w-16"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          No Submissions Yet
        </h3>
        <p className="text-gray-500">
          Vendor submissions will appear here once they are submitted.
        </p>
      </div>
    );
  }

  const formatCurrency = (amount: string) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(parseFloat(amount));
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="space-y-6">
      {vendors.map((vendor) => (
        <div
          key={vendor.id}
          className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
        >
          <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
            <div className="mb-4 md:mb-0">
              <h3 className="text-xl font-bold text-gray-900">
                {vendor.fullName || vendor.firstName}
              </h3>
              {vendor.company && (
                <p className="text-sm text-gray-600">{vendor.company}</p>
              )}
            </div>
            <div className="text-sm text-gray-500">
              Submitted: {formatDate(vendor.submittedAt)}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <h4 className="text-sm font-semibold text-gray-700 mb-2">
                Contact Information
              </h4>
              <div className="space-y-1 text-sm">
                <p className="text-gray-600">
                  <span className="font-medium">Email:</span> {vendor.email}
                </p>
                {vendor.phone && (
                  <p className="text-gray-600">
                    <span className="font-medium">Phone:</span> {vendor.phone}
                  </p>
                )}
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-gray-700 mb-2">
                Budget Range
              </h4>
              <div className="flex items-center gap-2 text-sm">
                <span className="px-3 py-1 bg-green-100 text-green-800 rounded-lg font-medium">
                  Min: {formatCurrency(vendor.minBudget)}
                </span>
                <span className="text-gray-400">—</span>
                <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-lg font-medium">
                  Max: {formatCurrency(vendor.maxBudget)}
                </span>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <h4 className="text-sm font-semibold text-gray-700 mb-2">
              Resources & Services
            </h4>
            <p className="text-sm text-gray-600 whitespace-pre-wrap bg-gray-50 p-4 rounded-lg">
              {vendor.resources}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-200">
            <h4 className="text-sm font-semibold text-gray-700 w-full">
              Attachments
            </h4>
            {vendor.cvFileName && (
              <div className="flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-700 rounded-lg text-sm">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                <span>CV: {vendor.cvFileName}</span>
              </div>
            )}
            {vendor.rateCardFileName && (
              <div className="flex items-center gap-2 px-4 py-2 bg-purple-50 text-purple-700 rounded-lg text-sm">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                <span>Rate Card: {vendor.rateCardFileName}</span>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
