export const setUploadFolder = (folder) => (req, res, next) => {
    req.uploadFolder = `DevSphere/${folder}`;
    next();
};