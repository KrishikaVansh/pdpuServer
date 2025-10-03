export const getDbStatus = (req, res) => {
    
    res.status(200).json({ message: "Success: You have access to the Database service." });
};
