import mongo from 'mongoose';
const Schema = mongo.Schema;
const shortUrlSchema = new Schema({
fullUrl: {
    type: String,
    required: true
},
shortUrl: {
    type: String,
    required: true,
    unique: true,
    index: true
},
createdAt: {
    type: Date,
    default: Date.now,
    expires: '1d' // This will automatically delete the document after 1 day
},
clicks: {
    type: Number,
    default: 0
},
user:{
    type: Schema.Types.ObjectId,
    ref: 'User' // Assuming you have a User model
}
}
);  

const ShortUrl = mongo.model('ShortUrl', shortUrlSchema);

export default ShortUrl;