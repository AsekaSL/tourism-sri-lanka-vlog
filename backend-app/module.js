const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const profileData = new Schema({   
  id: Number,
  name: String,
  email: String,
  password: String,
  avatar: String,
  level: String,
  xp: Number,
  nextLevelXp: Number,
  joinDate: String,
  location: String,
  bio: String,
  stats: Object,
  badges: Array,
  trips: Array,
  photos: Array
});

const ProfileData = mongoose.model("ProfileDatas", profileData);

module.exports = ProfileData;