
// Mock mint SBT pour test local
window.mintSBT = async function(wallet, identity, type) {
  return {
    id: Math.random().toString(36).substring(2, 10),
    wallet,
    identity,
    type
  };
};
