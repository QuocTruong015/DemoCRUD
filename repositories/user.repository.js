const User = require("../models/User");

class UserRepository {
    
    //Get all users
    async getAllUsers() {
        return await User.find();
    }

    //Get user by ID
    async getUserById(id) {
        return User.findById(id);
    }
    
    //Create user
    async createUser(userData) {
        return User.create(userData);
    }

    //Update user
    async updateUser(id, userData) {
        return User.findByIdAndUpdate(id, userData, { new: true });
    }

    //Delete user
    async deleteUser(id) {
        return User.findByIdAndDelete(id);
    }
}

module.exports = new UserRepository();