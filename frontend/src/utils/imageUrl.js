export const getImageUrl = (imagePath) => {
    if (!imagePath) return "";
    if (imagePath.startsWith("http://") || imagePath.startsWith("https://")) {
        return imagePath;
    }
    return `${process.env.REACT_APP_MEDIA_LINK}/${imagePath}`;
};
