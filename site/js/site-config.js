// Display ad unit codes live in build/build.py (AD_UNITS), which writes them into the pages.
window.SITE_CONFIG = {
  gamNetworkCode: "23396527670",                      // Google Ad Manager
  gamDisplayUnits: {                                  // ad position: ad unit code in Ad Manager
    bfg_top: "quentrixa.org_d1",
    bfg_quiz_start: "quentrixa.org_d2",
    bfg_result: "quentrixa.org_d2",
    bfg_quiz_home: "quentrixa.org_d3",
    bfg_content: "quentrixa.org_d3"
  },
  gamRewardedUnit: "quentrixa.org_reward",
  gamInterstitialUnit: "quentrixa.org_inter",
  gamGameInterstitialUnit: "quentrixa.org_inter",
  analyticsId: "",     // "G-XXXXXXXXXX"
  googleAdsId: "",     // "AW-XXXXXXXXXXX"
  rewardCoins: 5       // coins given for a watched rewarded ad
};
