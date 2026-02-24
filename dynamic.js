// ...existing code...
// Dynamic SDK integration (mocked for demo)
window.dynamicConnect = async function(email) {
  // Utilisez window.BACCHA_CONFIG.DYNAMIC_PROJECT_ID ici
  // Only Email Magic Link
  // Embedded Wallets enabled
  // Replace with Dynamic SDK logic
  // Exemple : Dynamic.init({ projectId: window.BACCHA_CONFIG.DYNAMIC_PROJECT_ID, ... })
  return new Promise(resolve => setTimeout(resolve, 1000));
};
window.dynamicGetWallet = function() {
  // Return mock wallet address
  return '0xBacchaFestivalWallet';
};