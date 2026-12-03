// ====== SIRF YAHAN SE SETTINGS BADLO ======
module.exports = {
  // Jo page extended screen pe chalana hai
  START_URL: 'https://vj3.dkedits.in/',

  // Expiry band hai. Dobara chalu karna ho to date likho, jaise '2026-12-31T00:00:00+05:30'
  EXPIRY: null,

  // true = output SIRF extended screen pe. Extended nahi hai to wait screen, lagte hi output turant chalu
  EXTENDED_ONLY: true,
  // true = video/canvas poori screen pe stretch (aspect ratio ignore)
  STRETCH: true,
  ALWAYS_ON_TOP: true,
  HIDE_CURSOR: true,

  // Website pe naya update aaya ya nahi, har itne ms me check (online ho tab)
  UPDATE_CHECK_MS: 60 * 1000,

  // Offline cache (video + page) is secret se encrypt hota hai. Apna kuch bhi rakh lo.
  CACHE_SECRET: 'dk-edits-vj-change-this-secret-2026'
};
