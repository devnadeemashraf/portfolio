/**
 * The editor saves to files on disk unless GitHub storage is on, and a deployed server can't keep
 * those files. So /keystatic exists in local development, or in production only with GitHub storage.
 */
export const keystaticEnabled =
  process.env.NODE_ENV === 'development' || process.env.NEXT_PUBLIC_KEYSTATIC_STORAGE === 'github';
