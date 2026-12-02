 const mongoose = require("mongoose");
 
const productSchema =  mongoose.Schema ( {
    name : {
        type : String,
        required: true,
    },
    description : {
        type: String,
    },
    price : {
        type : Number,
        required : true,
    },
    category : {
        type : String,
        required : true,
    },
    image : {
        type : String,
    },
	stock : {
        type : Number,
    }
});

const Product = mongoose.model("Product", productSchema);
module.exports = Product;