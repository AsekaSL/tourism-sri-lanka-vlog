const mongoose = require("mongoose");
const ProfileData = require("./module.js");

const getProfileData = (req) => {
    return new Promise((resolve, reject) => {
        ProfileData.findOne({email: req.email, password: req.password})
        .then(response => {
            resolve(response);
        })
        .catch(error => {
            reject(error);
        })
    })
};

const addProfileData = (req) => {
    return new Promise((resolve, reject) => {
        ProfileData.find()
        .then(response =>{
            console.log(response);
        })
        const profileData = new ProfileData({
            id: 2,
            name: req.name,
            email: req.email,
            password: req.password,
            avatar: req.avatar,
            level: req.level,
            xp: req.xp,
            nextLevelXp: req.nextLevelXp,
            joinDate: req.joinDate,
            location: req.location,
            bio: req.bio,
            stats: req.stats,
            badges: req.badges,
            trips: req.trips,
            photos: req.photos
        });
        profileData.save()
        .then(response => {
            resolve(response);
        })
        .catch(error => {
            reject(error);
        })
    })
};

const getAllData = () => {
    return new Promise((resolve, reject) => {
        ProfileData.find()
        .then(response => {
            resolve(response);
        })
        .catch(error => {
            reject(error);
        })
    })
};

const deleteProfileData = (req) => {
    return new Promise((resolve, reject) => {
        ProfileData.deleteOne({_id: req.id})
        .then(response => {
            resolve(response);
        })
        .catch(error => {
            reject(error);
        })
    })
};

exports.getProfileData = getProfileData;
exports.addProfileData = addProfileData;
exports.getAllData = getAllData;
exports.deleteProfileData = deleteProfileData;