function getContactHref(value: string | undefined): string | undefined {
  if (!value?.trim()) return;

  const url = URL.canParse(value.trim()) ? new URL(value.trim()) : undefined;
  if (
    (url?.protocol === 'https:' && !url.username && !url.password) ||
    (url?.protocol === 'mailto:' && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(url.pathname))
  ) {
    return url.href;
  }

  throw new Error('CONSULTING_CONTACT_URL must be an HTTPS contact link or a mailto address.');
}

const defaultContactHref = 'mailto:rodger.roberts.jr@pm.me?subject=Consulting%20discovery%20call';
export const consultingContactHref = getContactHref(
  import.meta.env.CONSULTING_CONTACT_URL ?? defaultContactHref,
);
export const consultingEmailAddress = consultingContactHref?.startsWith('mailto:')
  ? new URL(consultingContactHref).pathname
  : undefined;
