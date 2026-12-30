/** Settings shared by every trade. */
export const site = {
  brand: 'Crane & Cottonwood',
  /**
   * demo = true keeps the site honest as a portfolio piece: search engines are
   * told not to index it, sample content is labelled, and forms never send.
   * For a real client, set it to false and fill in formEndpoint.
   */
  demo: true,
  /** URL that accepts a multipart form POST (Formspree, Basin, your own API). */
  formEndpoint: '',
  city: 'Lincoln, NE 68508',
  hours: [
    ['Monday to Friday', '7:30 am to 5:30 pm'],
    ['Saturday', '9 am to noon'],
    ['Sunday', 'Closed'],
  ],
} as const;
