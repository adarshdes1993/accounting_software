// Self-destruct logic for web/desktop frontend
// This function should be called on a single wrong attempt

export function selfDestruct() {
  // Attempt to clear all local storage and session storage
  try {
    localStorage.clear();
    sessionStorage.clear();
  } catch (e) {
    // Ignore errors
  }

  // Attempt to delete IndexedDB databases
  if (window.indexedDB && indexedDB.databases) {
    indexedDB.databases().then((dbs) => {
      dbs.forEach((db) => {
        indexedDB.deleteDatabase(db.name);
      });
    });
  }

  // Optionally, redirect to a 'destroyed' page or close the window
  window.location.replace('about:blank');
  setTimeout(() => {
    window.close();
  }, 100);
}
