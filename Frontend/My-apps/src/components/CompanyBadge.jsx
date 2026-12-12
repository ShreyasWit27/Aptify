import React from "react";

const CompanyBadge = ({ name, shortCode, logoUrl, size = "md" }) => {
  const code = shortCode || (name ? name.slice(0, 3).toUpperCase() : "CO");
  const dimensions =
    size === "lg"
      ? "w-14 h-14 text-sm rounded-2xl"
      : size === "sm"
      ? "w-10 h-10 text-xs rounded-xl"
      : "w-12 h-12 text-xs rounded-xl";

  return (
    <div
      className={`${dimensions} bg-primary/15 border border-border flex items-center justify-center shrink-0 overflow-hidden font-heading font-black tracking-wider text-card-title`}
    >
      {logoUrl ? (
        <img src={logoUrl} alt={name} className="w-full h-full object-contain p-1.5" />
      ) : (
        <span>{code}</span>
      )}
    </div>
  );
};

export default CompanyBadge;
