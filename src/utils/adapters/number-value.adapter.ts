export const numberToMoneyAdapter = ({
  value = 0,
  numberOfDecimals = 2,
}: {
  value?: number | null;
  numberOfDecimals?: number;
}) => {
  const fixedValue = value?.toFixed(numberOfDecimals);
  return "$" + fixedValue;
};

export const numberToPercentageAdapter = ({
  decimalValue,
  numberOfDecimals = 2,
}: {
  decimalValue?: number | null;
  numberOfDecimals?: number;
}) => {
  const fixedValue = ((decimalValue || 0) * 100)?.toFixed(numberOfDecimals);
  return fixedValue + "%";
};

export const calculateValueDollarWithTax = ({
  value,
  percentage,
}: {
  value: number;
  percentage: number;
}) => {
  const tax = (value * percentage) / 100;

  return numberToMoneyAdapter({
    value: value + tax,
  });
};
