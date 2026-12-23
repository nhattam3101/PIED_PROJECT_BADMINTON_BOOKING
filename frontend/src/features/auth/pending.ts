// Chỉ nằm trong bộ nhớ: không vào URL, history.state hay storage. F5 là mất.
export interface PendingVerification {
  email: string;
  password: string;
  /** Lúc BE vừa gửi mã (register, resend). Login không gửi mã nên không có. */
  sentAt?: number;
}

const RESEND_INTERVAL_S = 60;

let pending: PendingVerification | null = null;

export const getPending = () => pending;
export const setPending = (value: PendingVerification) => {
  pending = value;
};
export const clearPending = () => {
  pending = null;
};

export function cooldownLeft() {
  if (!pending?.sentAt) return 0;
  return Math.max(0, Math.ceil(RESEND_INTERVAL_S - (Date.now() - pending.sentAt) / 1000));
}
