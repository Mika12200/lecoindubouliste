/*
 * LIENS PARTENAIRES — le seul fichier à modifier quand vos comptes sont validés.
 *
 * 1) Decathlon (programme Rakuten Advertising, 6 % à 9 % par vente) :
 *    - rakutenId    : votre identifiant éditeur Rakuten (visible dans les liens que Rakuten vous donne : ...?id=XXXXXXXX...)
 *    - decathlonMid : l'identifiant annonceur Decathlon (le "mid=" des liens Rakuten Decathlon)
 * 2) Amazon (facultatif, si vous rouvrez un compte Partenaires) : amazonTag, ex. "montag-21"
 *
 * Tant qu'un identifiant est vide, les liens mènent quand même au bon rayon,
 * mais sans commission.
 */
var AFFILIATION = {
  rakutenId: "",
  decathlonMid: "",
  amazonTag: ""
};

(function () {
  var liens = document.querySelectorAll("a[data-shop]");
  for (var i = 0; i < liens.length; i++) {
    var a = liens[i];
    var shop = a.getAttribute("data-shop");
    var url = a.getAttribute("href");
    if (shop === "decathlon" && AFFILIATION.rakutenId && AFFILIATION.decathlonMid) {
      a.href = "https://click.linksynergy.com/deeplink?id=" + AFFILIATION.rakutenId +
        "&mid=" + AFFILIATION.decathlonMid + "&murl=" + encodeURIComponent(url);
    } else if (shop === "amazon" && AFFILIATION.amazonTag) {
      a.href = url + (url.indexOf("?") > -1 ? "&" : "?") + "tag=" + AFFILIATION.amazonTag;
    }
    a.setAttribute("rel", "sponsored nofollow noopener");
    a.setAttribute("target", "_blank");
  }
})();
