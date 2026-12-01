"use client";

import { useRef } from "react";
import { PayPalScriptProvider, PayPalButtons, FUNDING } from "@paypal/react-paypal-js";

export default function PaypalButton({
  clientId, currency, validate, createOrder, onApprove, onError, disabled,
}) {
  const latest = useRef({});
  latest.current = { validate, createOrder, onApprove, onError };

  if (!clientId) return <p>Loading payment...</p>;

  return (
    <PayPalScriptProvider
      options={{
        clientId, currency, intent: "capture", components: "buttons",
        locale: "en_US",
        disableFunding: "credit,paylater",
      }}
    >
          <PayPalButtons
              style={{ layout: "vertical", label: "pay" }}
              disabled={disabled}
              onClick={(data, actions) => latest.current.validate() ? actions.resolve() : actions.reject()}
              createOrder={() => latest.current.createOrder()}
              onApprove={(data, actions) => latest.current.onApprove(data, actions)}
              onCancel={() => latest.current.onError(null)}
              onError={(err) => latest.current.onError(err)}
          />
    </PayPalScriptProvider>
  );
}