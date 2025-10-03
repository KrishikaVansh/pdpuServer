export const getStorageStatus = (req, res) => {
    
    res.status(200).json({ message: "Success: You have access to the Storage service." });
};
