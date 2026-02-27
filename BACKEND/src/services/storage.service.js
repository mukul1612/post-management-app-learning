const Imagekit = require("@imagekit/nodejs");

const imagekit = new Imagekit({
   
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});
async function uploadFile(file) {
    try {
        const response = await imagekit.files.upload({
            file: (file.buffer).toString('base64'),
            fileName: file.originalname,
        });
        return response;
    } catch (error) {   
        console.log(error);
    }
}

module.exports = uploadFile;