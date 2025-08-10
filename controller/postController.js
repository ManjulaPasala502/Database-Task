const Post = require('../model/PostModel');

// Get all posts
const getPosts = async (req, res) => {
    const LocalPost = req.app.locals.LocalPost;
    const AtlasPost = req.app.locals.AtlasPost;
    try {
        const localPosts = await LocalPost.find();
        const atlasPosts = await AtlasPost.find();
        res.json({ local: localPosts, atlas: atlasPosts });
    }
    catch (err) {

        res.status(500).json({ message: err.message });
    }
};

// Add a new post
const addPost = async (req, res) => {
    const LocalPost = req.app.locals.LocalPost;
    const AtlasPost = req.app.locals.AtlasPost;

    try {
        const { title, content } = req.body;
        const localPost = new LocalPost({ title, content });
        const atlasPost = new AtlasPost({ title, content });
        await localPost.save();
        await atlasPost.save();
        res.json({ message: 'Post added successfully to both DBs', localPost,atlasPost});
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Delete a post
const deletePost = async (req, res) => {
    const LocalPost = req.app.locals.LocalPost;
    const AtlasPost = req.app.locals.AtlasPost;
    try {
        const localDeleted = await LocalPost.findByIdAndDelete(req.params.id);
        const atlasDeleted = await AtlasPost.findByIdAndDelete(req.params.id);

        if (!localDeleted && !atlasDeleted)
            return res.status(404).json({ message: 'Post not found in both DBS' });
        res.json({ message: 'Post deleted successfully in both DBs', post: localDeleted, atlasDeleted });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Update a post
const updatePost = async (req, res) => {
    const LocalPost = req.app.locals.LocalPost;
    const AtlasPost = req.app.locals.AtlasPost;
    try {
        const updatedLocalPost = await LocalPost.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        const updatedAtlasPost = await AtlasPost.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!updatedLocalPost && !updatedAtlasPost)
            return res.status(404).json({ message: 'Post not found in both DBs' });
        res.json({
            message: 'Post updated in both DBs',
            updatedLocalPost,
            updatedAtlasPost,
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }

};
module.exports = { getPosts, addPost, deletePost, updatePost }