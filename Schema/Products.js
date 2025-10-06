const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const ProductSchema = new Schema({
    title : {
        type: String,
        required: true
    },
    description : {
        type: String,
        required: true
    },
    category : {
        type : String,
        required: true
    },
    price : {
        type : Number,
        required: true
    },
    rating : {
        type : Number,
        required: true
    },
    ImageUrl : {
        type : String,
        required: true
    }
});

module.exports = mongoose.model('products', ProductSchema);