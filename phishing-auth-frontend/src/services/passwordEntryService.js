import api from './api';

const passwordEntryService = {
    // Retrieve the authenticated user's entries
    getAll: async () => {
        const response = await api.get('/api/password-entries');
        return response.data;
    },

    // Create a new entry
    create: async (entryData) => {
        const response = await api.post('/api/password-entries', entryData);
        return response.data;
    },

    // Retrieve one entry
    getOne: async (id) => {
        const response = await api.get(`/api/password-entries/${id}`);
        return response.data;
    },

    // Update an existing entry
    update: async (id, entryData) => {
        const response = await api.put(`/api/password-entries/${id}`, entryData);
        return response.data;
    },

    // Delete an entry
    delete: async (id) => {
        const response = await api.delete(`/api/password-entries/${id}`);
        return response.data;
    },
};

export default passwordEntryService;