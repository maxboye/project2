// grab the things we need
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// create a schema
const gameSchema = new Schema({
	// You can add specifics to each one too that help with validation, like making something required, or unique
	name: {
    	type: String,
    	required: true,
    	unique: true
	},

	genre: {
    	type: String,
    	enum: ["strategy", "party", "skill", "war", ""],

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
});

// Turn the schema you created into a "Model".
// mongoose.model("ModelNameSingular", modelSchema);
// "ModelNameSingular" will automatically be pluralized for you,
//and that pluralized version of the model name will also
//become the name of the MongoDB collection.

module.exports = mongoose.model("Game", gameSchema);
