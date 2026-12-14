import React from "react";
import { Car, Compass, Landmark, Plane, Route, Users } from "lucide-react";
import { ServiceIconName } from "@/content/types";

export function ServiceIcon({
  name,
  size = 28,
  className = "",
}: {
  name: ServiceIconName;
  size?: number;
  className?: string;
}) {
  const props = {
    size,
    strokeWidth: 1.6,
    className: `k-service-icon ${className}`,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "plane":
      return <Plane {...props} />;
    case "compass":
      return <Compass {...props} />;
    case "car":
      return <Car {...props} />;
    case "landmark":
      return <Landmark {...props} />;
    case "users":
      return <Users {...props} />;
    case "route":
      return <Route {...props} />;
  }
}
