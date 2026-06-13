function SummaryCard({
  icon,
  title,
  value,
  subtitle,
  valueColor = "text-black",
}) {
  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 hover:shadow-md transition-all duration-300">
      
      {/* Icon & Title */}
      <div className="flex items-center gap-4 mb-6">
        {icon}

        <h3 className="text-xl font-semibold text-gray-900">
          {title}
        </h3>
      </div>

      {/* Value */}
      <h2 className={`text-4xl font-bold ${valueColor}`}>
        {value}
      </h2>

      {/* Subtitle */}
      <p className="mt-4 text-gray-500">
        {subtitle}
      </p>
    </div>
  );
}

export default SummaryCard;