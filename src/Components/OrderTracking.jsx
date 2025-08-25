import React from "react";

const OrderTracking = ({ order }) => {
  const getStatusSteps = (status) => {
    const steps = [
      { name: "Order Placed", status: "placed", icon: "📦" },
      { name: "Processing", status: "processing", icon: "⚙️" },
      { name: "Dispatched", status: "dispatched", icon: "🚚" },
      { name: "Out for Delivery", status: "out_for_delivery", icon: "🏍️" },
      { name: "Delivered", status: "delivered", icon: "✅" },
    ];

    const currentIndex = steps.findIndex(
      (step) => step.status === status.toLowerCase().replace(" ", "_")
    );

    return steps.map((step, index) => ({
      ...step,
      completed: index <= currentIndex,
      current: index === currentIndex,
    }));
  };

  const statusSteps = getStatusSteps(order.status);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-semibold mb-4">Order Tracking</h3>
      <div className="space-y-4">
        <div className="flex justify-between items-center mb-4">
          <div>
            <p className="text-gray-600">Tracking Number</p>
            <p className="font-mono font-bold">{order._id}</p>
          </div>
          <div className="text-right">
            <p className="text-gray-600">Estimated Delivery</p>
            <p className="font-semibold">{order.requestedDeliveryDate}</p>
          </div>
        </div>

        <div className="relative">
          <div className="absolute left-4 top-5 h-3/4 w-1 bg-gray-200"></div>
          <div className="space-y-6">
            {statusSteps.map((step, index) => (
              <div key={index} className="flex items-start">
                <div
                  className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center z-10 ${
                    step.completed
                      ? "bg-green-500 text-white"
                      : step.current
                      ? "bg-blue-500 text-white"
                      : "bg-gray-200 text-gray-500"
                  }`}
                >
                  {step.icon}
                </div>
                <div className="ml-4">
                  <p
                    className={`font-semibold ${
                      step.completed
                        ? "text-green-700"
                        : step.current
                        ? "text-blue-700"
                        : "text-gray-500"
                    }`}
                  >
                    {step.name}
                  </p>
                  {step.current && (
                    <p className="text-sm text-gray-600 mt-1">
                      Your order is currently {step.name.toLowerCase()}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {order.deliveredBy && (
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <h4 className="font-semibold text-blue-800 mb-2">Delivery Agent</h4>
            <p className="text-blue-600">{order.deliveredBy.name}</p>
            <p className="text-sm text-blue-600">
              Contact your delivery agent for updates
            </p>
          </div>
        )}

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h4 className="font-semibold text-gray-800 mb-2">Pickup Address</h4>
            <p className="text-gray-600">{order.placedBy.name}</p>
            <p className="text-gray-600">{order.phoneNumber}</p>
          </div>
          <div>
            <h4 className="font-semibold text-gray-800 mb-2">
              Delivery Address
            </h4>
            <p className="text-gray-600">{order.receiverName}</p>
            <p className="text-gray-600">{order.parcelDeliveryAddress}</p>
            <p className="text-gray-600">{order.receiverPhoneNumber}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderTracking;
