export const storage = {
    save(key, value) {
        localStorage.setItem(key, JSON.stringify(value));
    },
    load(key) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : [];
        } catch (e) {
            return [];
        }
    }
};
