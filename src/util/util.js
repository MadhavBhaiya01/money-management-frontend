import moment from "moment";

/**
 * Add Indian-style thousands separators
 *
 * Examples:
 * 5000      -> 5,000
 * 50000     -> 50,000
 * 195000    -> 1,95,000
 * 240000    -> 2,40,000
 */
export const addThousandsSeparator = (num) => {
  if (num == null || isNaN(num)) return "";

  const numStr = num.toString();

  const parts = numStr.split(".");

  let integerPart = parts[0];
  const fractionalPart = parts[1];

  const lastThree = integerPart.substring(integerPart.length - 3);

  const otherNumbers = integerPart.substring(0, integerPart.length - 3);

  if (otherNumbers !== "") {
    const formattedOtherNumbers = otherNumbers.replace(
      /\B(?=(\d{2})+(?!\d))/g,
      ",",
    );

    integerPart = formattedOtherNumbers + "," + lastThree;
  } else {
    integerPart = lastThree;
  }

  return fractionalPart ? `${integerPart}.${fractionalPart}` : integerPart;
};

/**
 * Format amount as Indian Rupees
 *
 * Examples:
 * 5000      -> ₹5,000
 * 50000     -> ₹50,000
 * 195000    -> ₹1,95,000
 * 240000    -> ₹2,40,000
 */
export const formatCurrency = (num) => {
  if (num == null || isNaN(num)) {
    return "₹0";
  }

  return `₹${addThousandsSeparator(num)}`;
};

/**
 * Prepare income line chart data
 */
export const prepareIncomeLineChartData = (data = []) => {
  // Group data by date
  const groupedByDate = data.reduce((acc, item) => {
    const dateKey = item.date;

    if (!acc[dateKey]) {
      acc[dateKey] = {
        date: dateKey,
        totalAmount: 0,
        items: [],
      };
    }

    acc[dateKey].totalAmount += item.amount;

    acc[dateKey].items.push(item);

    return acc;
  }, {});

  // Convert grouped object to array
  let chartData = Object.values(groupedByDate);

  // Sort by date
  chartData.sort((a, b) => new Date(a.date) - new Date(b.date));

  // Format date for X-axis
  chartData = chartData.map((dataPoint) => ({
    ...dataPoint,
    month: moment(dataPoint.date).format("Do MMM"),
  }));

  return chartData;
};
