export const storage = {
  setAuth: (isAuthenticated, username) => {
    localStorage.setItem('isAuthenticated', isAuthenticated.toString());
    localStorage.setItem('currentUser', username);
  },
  
  getAuth: () => {
    return {
      isAuthenticated: localStorage.getItem('isAuthenticated') === 'true',
      currentUser: localStorage.getItem('currentUser') || ''
    };
  },
  
  clearAuth: () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('currentUser');
  },
  
  getChatMessages: () => {
    const messages = localStorage.getItem('chatMessages');
    return messages ? JSON.parse(messages) : [];
  },
  
  saveChatMessages: (messages) => {
    localStorage.setItem('chatMessages', JSON.stringify(messages));
  },
  
  getNotes: () => {
    const notes = localStorage.getItem('sharedNotes');
    return notes ? JSON.parse(notes) : [];
  },
  
  saveNotes: (notes) => {
    localStorage.setItem('sharedNotes', JSON.stringify(notes));
  }
};