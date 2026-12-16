/**
 * Public business facts for JSON-LD and the author byline.
 *
 * Filled values were confirmed by the site owner. Anything marked TODO stays
 * empty until the owner supplies it — never invent a person's name, photo,
 * biography, UEN, telephone number, street, or reviews. Empty fields are
 * omitted from JSON-LD and are not shown on pages.
 *
 * Telephone and UEN are not stored here. Set `VITE_CONTACT_PHONE` and
 * `VITE_COMPANY_REGISTRATION_NO` when the owner has them (see `.env.example`).
 * Company profile URLs stay in `VITE_SOCIAL_*`, not in `author.sameAs`.
 */
export const businessProfile = {
  /** Trading name the pages already use. Overridden by `VITE_COMPANY_NAME` when set. */
  name: 'Panda Smart',
  nameZh: 'Panda 智能',
  /** Name used on the smart-home pages. */
  serviceName: 'Panda Smart Home',

  /**
   * Owner-confirmed 2026-11-29. Postal code only — no public street.
   * TODO(owner): set `streetAddress` only if a street should be published.
   */
  address: {
    streetAddress: null as string | null,
    addressLocality: 'Singapore',
    postalCode: '330066',
    addressCountry: 'SG',
  },
  /** Visible line on the contact page, footer, and about/privacy details. */
  locationLabel: 'Singapore 330066',
  locationLabelZh: '新加坡 330066',

  /**
   * TODO(owner): founder, a real person's name only after you supply it.
   * Null is omitted from JSON-LD.
   */
  founderName: null as string | null,

  author: {
    /** Byline and BlogPosting author. Owner decision 2026-11-29. */
    name: 'Panda',
    /** TODO(owner): path under public/, e.g. '/authors/panda.jpg'. Null hides the photo. */
    photo: null as string | null,
    /** TODO(owner): short bio in English. Null hides the bio. */
    bioEn: null as string | null,
    /** TODO(owner): short bio in Chinese. Null hides the bio. */
    bioZh: null as string | null,
    /**
     * TODO(owner): this author's own profile URLs.
     * An empty list is omitted from the Person node.
     */
    sameAs: [] as string[],
  },
} as const
