export function getMaxInstallmentWithoutInterest(
  boolInstallmentsFee: Record<number, boolean>
) {
  let maxInstallment = 0;

  for (let i = 1; i <= 12; i++) {
    if (boolInstallmentsFee[i] === true) {
      maxInstallment = i;
    }
  }

  return maxInstallment;
}
