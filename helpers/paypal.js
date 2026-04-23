const paypal = require("paypal-rest-sdk");

paypal.configure({
  mode: "sandbox", // or "live"
  client_id: "AbDQ5YW-7RJRAkZTH2jjZ1wg9JbQPtErczP2Xqin5QUjFNWRcC4DuVvIU2D0kmEZcBJwEZdlCemkZ7Lr",
  client_secret: "EH4Yp_kA6M2OUKTNUHEugGxo-xtEJD_EcrE89iEnqIYyXE1gHQg_iBM3B2Kj6re3MCzleJOznuI4QxRU",
});

module.exports = paypal;
