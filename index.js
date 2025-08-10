
const express=require('express');
const mongoose=require('mongoose');
const postRoutes = require('./routes/postRoutes');
const postSchema=require('./model/PostModel')

const app = express();
app.use(express.json());

const localConn = mongoose.createConnection('mongodb://127.0.0.1:27017/postsDB', {
});
const atlasConn=mongoose.createConnection('mongodb+srv://ManjulaPasala:Manju2025@cluster0.ihvhlfy.mongodb.net/postsDB?retryWrites=true&w=majority&appName=Cluster0')
const LocalPost = localConn.model('Post', postSchema);
const AtlasPost = atlasConn.model('Post', postSchema);

// Make these accessible to controllers
app.locals.LocalPost = LocalPost;
app.locals.AtlasPost = AtlasPost;

app.use('/api/post', postRoutes);
const Port=3000;

app.listen(Port, ()=>{
    console.log(`Server Running on http://localhost:${Port}`)
})