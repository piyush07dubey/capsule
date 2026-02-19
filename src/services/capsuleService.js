const CAPSULE_STORAGE_KEY = 'temporal_vault_capsules';

/**
 * Service to manage time capsules in localStorage.
 */
export const capsuleService = {
  /**
   * Get all capsules for the current user.
   * @param {string} userEmail 
   */
  getUserCapsules(userEmail) {
    try {
      const allCapsules = JSON.parse(localStorage.getItem(CAPSULE_STORAGE_KEY) || '[]');
      return allCapsules.filter(c => c.userEmail === userEmail);
    } catch (error) {
      console.error('Error fetching capsules:', error);
      return [];
    }
  },

  /**
   * Create a new time capsule.
   * @param {Object} capsule { userEmail, message, unlockDate }
   */
  createCapsule(capsule) {
    try {
      const allCapsules = JSON.parse(localStorage.getItem(CAPSULE_STORAGE_KEY) || '[]');
      const newCapsule = {
        ...capsule,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        isOpened: false
      };
      
      allCapsules.push(newCapsule);
      localStorage.setItem(CAPSULE_STORAGE_KEY, JSON.stringify(allCapsules));
      return newCapsule;
    } catch (error) {
      console.error('Error creating capsule:', error);
      return null;
    }
  },

  /**
   * Delete a capsule by ID.
   * @param {string} id 
   */
  deleteCapsule(id) {
    try {
      const allCapsules = JSON.parse(localStorage.getItem(CAPSULE_STORAGE_KEY) || '[]');
      const filtered = allCapsules.filter(c => c.id !== id);
      localStorage.setItem(CAPSULE_STORAGE_KEY, JSON.stringify(filtered));
      return true;
    } catch (error) {
      console.error('Error deleting capsule:', error);
      return false;
    }
  }
};
