module.exports = {
    STANDARD_ROLE: '1457811814787186781',

    getStandardRole() {
        return this.STANDARD_ROLE;
    },

    changeSetting(newRole) {
        this.STANDARD_ROLE = newRole;
    }
};