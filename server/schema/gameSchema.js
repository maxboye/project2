// grab the things we need
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// create a schema
const gameSchema = new Schema({
	// You can add specifics to each one too that help with validation, like making something required, or unique
	title: {
    	type: String,
    	required: true,
    	unique: true
	},

	genre: {
    	type: String,
    	enum: ["strategy", "party", "skill", "war"],
		default: "strategy"

	},
	//here I am setting min/max for the number
	minPlayers: {
  	type: Number,
  	min: 1,
	},
	maxPlayers: {
  	type: Number,
  	min: 1,
	},
	playtime: {
	type: Number,
	min: 1,
	},

	isFavorited: {
	type: Boolean,
	default: false,
	},

	description: {
	type: String,
	required: true
	}
});



module.exports = mongoose.model("Game", gameSchema);
