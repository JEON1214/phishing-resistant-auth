import api from './api';

const userProfileService = {
    getProfile: async () => {
        const response = await api.get('/api/profile');
        return response.data;
    },

    updateProfile: async (profileData) => {
        const response = await api.put('/api/profile', profileData);
        return response.data;
    },
};

export default userProfileService;
