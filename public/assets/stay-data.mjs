// INE 46298, cents per occupied room. Jan-Nov 2026, Dec 2025.
// Verified against the hotel index and winter comparison by check-site.mjs.
export const hotelRates = {
  "alicante": [8577, 8990, 9766, 11738, 12258, 14126, 14643, 15571, 13603, 12299, 10105, 9458],
  "benidorm": [7808, 8184, 8071, 9184, 10311, 12748, 15329, 17518, 13250, 10716, 8928, 9029],
  "denia": [8510, 8729, 9436, 10335, 10003, 11445, 13890, 16059, 11774, 9951, 8573, 8059],
  "torrevieja": [null, null, 5697, 6609, 7947, 8296, 11753, 14347, 9866, null, null, null],
  "almeria": [7029, 6988, 6903, 7670, 7796, 9738, 13048, 15815, 9686, 8846, 7783, 6641],
  "roquetas-de-mar": [6818, 5224, 5217, 5582, 5972, 9813, 15736, 18345, 10564, 6909, 5983, 6274],
  "cadiz": [8246, 13019, 9575, 11585, 12467, 13750, 17308, 18149, 14509, 10996, 9842, 9796],
  "fuengirola": [7654, 7565, 7419, 8515, 9058, 9933, 12411, 13578, 11753, 9532, 7998, 8119],
  "malaga": [11963, 12333, 13302, 15355, 15959, 15496, 16226, 16305, 17954, 17572, 13713, 13624],
  "cartagena": [10277, 6356, 7172, 7369, 7816, 9838, 11607, 14810, 10053, 9052, 8377, 7829],
  "murcia": [6194, 6415, 6301, 7138, 7033, 6704, 6376, 6053, 6927, 7311, 7459, 6852],
  "valencia": [8766, 9842, 12013, 12951, 13731, 13545, 13557, 13503, 13844, 13717, 11637, 10895]
};
export const airports = {
  "aguilas": ["RMU", "LEI"],
  "alicante": ["ALC"],
  "almeria": ["LEI"],
  "almerimar": ["LEI"],
  "benidorm": ["ALC"],
  "cadiz": ["XRY", "SVQ"],
  "calp": ["ALC", "VLC"],
  "cartagena": ["RMU"],
  "denia": ["ALC", "VLC"],
  "fuengirola": ["AGP"],
  "guardamar-del-segura": ["ALC"],
  "huelva": ["SVQ"],
  "javea-xabia": ["ALC", "VLC"],
  "la-manga-del-mar-menor": ["RMU"],
  "los-alcazares": ["RMU"],
  "malaga": ["AGP"],
  "murcia": ["RMU"],
  "orihuela-costa": ["ALC"],
  "puerto-de-mazarron": ["RMU"],
  "roquetas-de-mar": ["LEI"],
  "san-pedro-del-pinatar": ["RMU"],
  "torrevieja": ["ALC"],
  "valencia": ["VLC"],
  "vera": ["LEI", "RMU"]
};
