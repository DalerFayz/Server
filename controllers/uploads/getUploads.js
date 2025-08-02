const getUploads = (req, res) => {
    res.json({  url: `/uploads/${req.file.originalname}`,  });
}

export default getUploads;