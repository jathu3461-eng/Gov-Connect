/**
 * UserController.ts
 * Manages user profile and personal information.
 */

export const UserController = {
    // Current user profile data
    getProfile: () => {
        return {
            name: "Jathusagini",
            email: "it24100076@my.sliit.lk",
            nic: "200377800009",
            phone: "0750408624",
            location: "Jaffna, Northern",
            accountStatus: "Verified",
            createdDate: "January 15, 2024"
        };
    }
};
