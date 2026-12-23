// Public Firebase web configuration only. Never add service-account keys or OAuth secrets.
const bcfProductionConfig = Object.freeze({
  enabled: true,
  googleEnabled: true,
  emailSignUpEnabled: false,
  firebase: {
    apiKey: "AIzaSyAehX6U5rFSBRBV2pztQiiMdFqMfvEEHXo",
    authDomain: "bharat-court-family.firebaseapp.com",
    projectId: "bharat-court-family",
    appId: "1:27012577772:web:7c3e03ead52709fa4368c9"
  }
});


// An explicit review=1 query switches to a DIFFERENT Firebase project. It grants no access to the production project.
const bcfReviewMode = new URLSearchParams(location.search).get('review') === '1';
window.BCF_AUTH_CONFIG = bcfReviewMode ? Object.freeze({
  enabled:true,googleEnabled:false,emailSignUpEnabled:false,review:true,
  reviewerUid:'6opDkwaHTAhgK8QwQ5TxEHS2NGQ2',memberUid:'Z05wiwjunuSRxMkDEc7XOispRFk1',
  firebase:{apiKey:'AIzaSyCiFlVcnr9oPh6JQiKam2-D0dOVXMSgyVs',authDomain:'bcf-review-sandbox.firebaseapp.com',projectId:'bcf-review-sandbox',appId:'1:417248928342:web:81d4570657f9697a7ed1f7'}
}) : bcfProductionConfig;

