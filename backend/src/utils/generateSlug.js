import slugify from "slugify";

const generateSlug = (title) => {
    return slugify(title, {
        lower: true,
        strict: true,
        trim: true,
    });
};

export default generateSlug;
